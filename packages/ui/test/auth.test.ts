import type { AuthResult, AuthStep } from '../src/runtime'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { AUTH_LOGOS, createMuz, MAuth, MButton, MTextField } from '../src/runtime'
import { button, settle, withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
  vi.useRealTimers()
})

function auth(props: Record<string, unknown> = {}, options = {}) {
  return mount(MAuth, {
    props: { disableAnimation: true, ...props },
    ...withMuz(options),
  })
}
const input = (name: string) => document.querySelector<HTMLInputElement>(`input[name="${name}"]`)!
async function type(name: string, value: string): Promise<void> {
  const el = input(name)
  el.value = value
  el.dispatchEvent(new Event('input', { bubbles: true }))
  await settle()
}
async function send(wrapper: ReturnType<typeof auth>): Promise<void> {
  await wrapper.get('form').trigger('submit')
  await settle()
}

describe('mAuth', () => {
  it('signs in with an email and a password, with the attributes password managers need', async () => {
    const onSubmit = vi.fn()
    const wrapper = auth({ appName: 'Acme', onSubmit })
    expect(wrapper.get('h1').text()).toBe('Sign in to Acme')
    expect(input('email').getAttribute('autocomplete')).toBe('username')
    expect(input('email').type).toBe('email')
    expect(input('password').getAttribute('autocomplete')).toBe('current-password')

    await type('email', 'ada@example.com')
    await type('password', 'secret')
    await send(wrapper)
    expect(onSubmit).toHaveBeenCalledWith({
      step: 'sign-in',
      values: { email: 'ada@example.com', password: 'secret' },
    })
  })

  it('checks the fields before it sends, and says what is wrong on them', async () => {
    const onSubmit = vi.fn()
    const wrapper = auth({ onSubmit })
    await send(wrapper)
    expect(onSubmit).not.toHaveBeenCalled()
    expect(wrapper.text()).toContain('Enter your email.')
    expect(wrapper.text()).toContain('Enter your password.')
    expect(document.activeElement).toBe(input('email'))

    await type('email', 'ada@')
    await send(wrapper)
    expect(wrapper.text()).toContain('Enter an email address')
  })

  it('is busy while the handler runs, and says so', async () => {
    let finish!: () => void
    const onSubmit = vi.fn(() => new Promise<void>(resolve => (finish = resolve)))
    const wrapper = auth({ onSubmit, email: 'ada@example.com' })
    await type('password', 'secret')
    await send(wrapper)
    expect(wrapper.attributes('aria-busy')).toBe('true')
    const submit = wrapper.get('button[type=submit]')
    expect(submit.attributes('data-loading')).toBeDefined()
    expect(submit.text()).toBe('Signing in…')
    expect(wrapper.get('[role=status]').text()).toBe('Signing in…')
    expect(input('password').readOnly).toBe(true)
    finish()
    await settle()
    expect(wrapper.attributes('aria-busy')).toBeUndefined()
    expect(submit.text()).toBe('Sign in')
  })

  it('moves to the step a handler returns, with focus on its field', async () => {
    const onSubmit = vi.fn((): AuthResult => ({ step: 'otp' }))
    const wrapper = auth({
      'onSubmit': onSubmit,
      'email': 'ada@example.com',
      'onUpdate:step': (step: AuthStep) => wrapper.setProps({ step }),
    })
    await type('password', 'secret')
    await send(wrapper)
    expect(wrapper.attributes('data-step')).toBe('otp')
    expect(wrapper.get('h1').text()).toBe('Enter the code')
    expect(input('code').getAttribute('autocomplete')).toBe('one-time-code')
    await settle()
    expect(document.activeElement).toBe(input('code'))
    expect(wrapper.get('[role=status]').text()).toBe('Enter the code')
    // The password is not kept.
    expect(wrapper.emitted('update:step')).toEqual([
      ['otp'],
    ])
  })

  it('sends a code once it is complete, and puts a wrong one on the field', async () => {
    const onSubmit = vi.fn((): AuthResult => ({ error: 'invalid-code' }))
    const wrapper = auth({ step: 'otp', onSubmit })
    await type('code', '123456')
    expect(onSubmit).toHaveBeenCalledWith({
      step: 'otp',
      values: { code: '123456' },
    })
    await settle()
    expect(wrapper.text()).toContain('That code is not right')
    expect(input('code').value).toBe('')
    expect(wrapper.find('[role=alert]').exists()).toBe(false)
  })

  it('shows the app\'s errors by code, and waits after too many attempts', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const wrapper = auth({
      email: 'ada@example.com',
      onSubmit: (): AuthResult => ({ error: 'rate-limited', retryAfter: 3 }),
    })
    await type('password', 'secret')
    await send(wrapper)
    expect(wrapper.get('[role=alert]').text()).toContain('Too many attempts. Try again in 3s.')
    expect(wrapper.get('button[type=submit]').attributes('disabled')).toBeDefined()
    vi.advanceTimersByTime(3100)
    await nextTick()
    expect(wrapper.get('button[type=submit]').attributes('disabled')).toBeUndefined()

    await wrapper.setProps({
      error: 'Your trial has ended.',
      onSubmit: () => ({
        errors: { email: 'No such account.' },
      }),
    })
    await send(wrapper)
    expect(wrapper.text()).toContain('No such account.')
    expect(document.activeElement).toBe(input('email'))
  })

  it('empties the password after wrong credentials', async () => {
    const wrapper = auth({
      email: 'ada@example.com',
      onSubmit: () => ({ error: 'invalid-credentials' }),
    })
    await type('password', 'secret')
    await send(wrapper)
    expect(wrapper.get('[role=alert]').text()).toContain('The email or the password is not right.')
    expect(input('password').value).toBe('')
    expect(document.activeElement).toBe(input('password'))
  })

  it('goes from forgot to check-email by itself, and sends again after the wait', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true })
    const onResend = vi.fn()
    const wrapper = auth({ onResend, resendCooldown: 2 })
    expect(button('Forgot password?')).toBeTruthy()
    button('Forgot password?').click()
    await settle()
    expect(wrapper.get('h1').text()).toBe('Reset your password')
    await type('email', 'ada@example.com')
    await send(wrapper)
    expect(wrapper.attributes('data-step')).toBe('check-email')
    expect(wrapper.get('p strong').text()).toBe('ada@example.com')
    expect(button('Send again in 2s').disabled).toBe(true)
    vi.advanceTimersByTime(2100)
    await settle()
    button('Send again').click()
    await settle()
    expect(onResend).toHaveBeenCalledWith({
      step: 'check-email',
      values: { email: 'ada@example.com' },
    })
    expect(wrapper.text()).toContain('Sent again.')
  })

  it('checks a new password and its confirmation, then goes back to sign in', async () => {
    const onSubmit = vi.fn()
    const wrapper = auth({ step: 'reset', email: 'ada@example.com', onSubmit })
    expect(input('password').getAttribute('autocomplete')).toBe('new-password')
    expect(input('username').getAttribute('autocomplete')).toBe('username')
    await type('password', 'short')
    await type('confirm', 'other')
    await send(wrapper)
    expect(wrapper.text()).toContain('Use 8 characters or more.')
    expect(wrapper.text()).toContain('The passwords are not the same.')
    await type('password', 'long enough')
    await type('confirm', 'long enough')
    await send(wrapper)
    expect(onSubmit).toHaveBeenCalledWith({
      step: 'reset',
      values: { password: 'long enough' },
    })
    expect(wrapper.attributes('data-step')).toBe('sign-in')
    expect(wrapper.text()).toContain('Your password has been changed.')
  })

  it('signs up with a name and a required consent to the legal links', async () => {
    const onSubmit = vi.fn()
    const legal = [
      { label: 'Terms', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
    ]
    const wrapper = auth({
      step: 'sign-up',
      askName: true,
      consent: true,
      legal,
      onSubmit,
    })
    expect(wrapper.text()).toContain('I agree to the Terms and Privacy Policy.')
    expect(wrapper.find('a[href="/privacy"]').exists()).toBe(true)
    await type('name', 'Ada Lovelace')
    await type('email', 'ada@example.com')
    await type('password', 'analytical')
    await send(wrapper)
    expect(onSubmit).not.toHaveBeenCalled()
    expect(wrapper.text()).toContain('Accept the terms to go on.')
    input('consent').click()
    await settle()
    await send(wrapper)
    expect(onSubmit).toHaveBeenCalledWith({
      step: 'sign-up',
      values: {
        name: 'Ada Lovelace',
        email: 'ada@example.com',
        password: 'analytical',
        consent: true,
      },
    })
  })

  it('draws real logos, in currentColor for those in one colour, and calls the app for a provider', async () => {
    let finish!: () => void
    const onProvider = vi.fn(() => new Promise<void>(resolve => (finish = resolve)))
    const wrapper = auth({
      providers: [
        'google',
        'github',
        { id: 'acme', label: 'Acme ID', icon: 'shield' },
      ],
      onProvider,
    })
    const google = wrapper.get('[data-provider=google]')
    expect(google.text()).toBe('Continue with Google')
    expect(google.find('svg path[fill="#4285f4"]').exists()).toBe(true)
    expect(wrapper.get('[data-provider=github] svg').attributes('fill')).toBe('currentColor')
    expect(wrapper.get('[data-provider=acme]').text()).toContain('shield')
    expect(wrapper.text()).toContain('or')

    await google.trigger('click')
    expect(onProvider).toHaveBeenCalledWith(expect.objectContaining({ id: 'google', label: 'Google' }))
    expect(google.text()).toBe('Taking you to Google…')
    expect(wrapper.get('[data-provider=github]').attributes('disabled')).toBeDefined()
    finish()
    await settle()
    expect(google.text()).toBe('Continue with Google')
  })

  it('lays many providers out in a grid, makes links of addresses and opens the SSO step', async () => {
    const wrapper = auth({
      providers: [
        { id: 'google', href: '/auth/google' },
        'apple',
        'microsoft',
        'sso',
      ],
    })
    expect(wrapper.get('a[data-provider=google]').attributes('href')).toBe('/auth/google')
    expect(wrapper.get('[data-provider=apple]').text()).toBe('Apple')
    expect(wrapper.get('[data-provider=apple]').attributes('aria-label')).toBe('Continue with Apple')
    await wrapper.get('[data-provider=sso]').trigger('click')
    await settle()
    expect(wrapper.attributes('data-step')).toBe('sso')
    expect(input('email').getAttribute('autocomplete')).toBe('email')
  })

  it('gives each drawing of a logo its own ids', () => {
    const wrapper = auth({
      providers: ['atlassian'],
      providerPosition: 'bottom',
    })
    const svg = wrapper.get('[data-provider=atlassian] svg').html()
    expect(AUTH_LOGOS.atlassian!.body).toContain('id="SVGH6PerbeJ"')
    expect(svg).not.toContain('id="SVGH6PerbeJ"')
    expect(svg).toMatch(/url\(#[^)]+SVGH6PerbeJ\)/)
  })

  it('has sign in and sign up as tabs, and steps as links with routes', async () => {
    const wrapper = auth({ tabs: true })
    expect(wrapper.findAll('[role=tab]').map(tab => tab.text())).toEqual(['Sign in', 'Sign up'])
    expect(wrapper.get('[role=tabpanel]').find('form').exists()).toBe(true)
    expect(wrapper.text()).not.toContain('No account yet?')

    const linked = auth({
      routes: { 'sign-up': '/sign-up', 'forgot': '/forgot' },
    })
    expect(linked.get('a[href="/sign-up"]').text()).toBe('Sign up')
    expect(linked.get('a[href="/forgot"]').text()).toBe('Forgot password?')
  })

  it('takes texts of its own', () => {
    const wrapper = auth({
      messages: {
        signInTitle: 'Oturum açın',
        errors: { locked: 'Hesap kilitli.' },
      },
      error: 'locked',
    })
    expect(wrapper.get('h1').text()).toBe('Oturum açın')
    expect(wrapper.get('[role=alert]').text()).toContain('Hesap kilitli.')
  })

  it('adds the app\'s own fields to what it sends', async () => {
    const onSubmit = vi.fn()
    const wrapper = mount(MAuth, {
      props: {
        step: 'magic-link',
        email: 'ada@example.com',
        onSubmit,
        disableAnimation: true,
      },
      slots: {
        fields: ({ values }: { values: Record<string, unknown> }) => {
          values.team ??= 'acme'
          return h('span', 'team')
        },
      },
      ...withMuz(),
    })
    await send(wrapper)
    expect(onSubmit).toHaveBeenCalledWith({
      step: 'magic-link',
      values: { email: 'ada@example.com', team: 'acme' },
    })
    expect(wrapper.attributes('data-step')).toBe('check-email')
  })

  it('renders every layout on the server, with the visual and the brand where they go', async () => {
    for (const layout of ['card', 'split', 'cover', 'plain'] as const) {
      const app = createSSRApp({
        render: () => h(MAuth, {
          layout,
          appName: 'Acme',
          providers: ['google', 'github'],
        }, {
          visual: () => h('canvas', { class: 'shader' }),
          aside: () => h('p', 'Ship faster.'),
          actions: () => h('a', { href: '/' }, 'Home'),
        }),
      })
      app.use(createMuz({ syncRoot: false }))
      const html = await renderToString(app)
      expect(html).toContain('Sign in to Acme')
      expect(html).toContain('Continue with Google')
      expect(html.includes('class="shader"'), layout).toBe(layout === 'split' || layout === 'cover')
      expect(html.includes('<main'), layout).toBe(layout !== 'plain')
      expect(html.includes('<h1'), layout).toBe(layout !== 'plain')
    }
  })

  it('switches recipe with the theme and takes the card\'s surface props', () => {
    const material = auth({ elevation: 3 })
    expect(material.get('main > div').classes()).toEqual(expect.arrayContaining(['rounded-2xl', 'shadow-elevation-3']))
    const normal = auth({}, { theme: 'normal' })
    expect(normal.get('main > div').classes()).toEqual(expect.arrayContaining(['rounded-lg', 'border']))
  })

  it('hands its props objects to the fields and buttons, and keeps what they are for', async () => {
    const wrapper = auth({
      appName: 'Acme',
      providers: ['google'],
      fieldProps: { variant: 'filled', radius: 'lg' },
      buttonProps: { color: 'tertiary' },
      providerProps: { variant: 'tonal', class: 'extra' },
    })
    const fields = wrapper.findAllComponents(MTextField)
    expect(fields.length).toBeGreaterThan(1)
    for (const field of fields)
      expect(field.find('[data-variant]').attributes('data-variant')).toBe('filled')
    expect(input('password').getAttribute('autocomplete')).toBe('current-password')
    const buttons = wrapper.findAllComponents(MButton)
    const submit = buttons.find(b => b.attributes('type') === 'submit')!
    expect(submit.classes()).toContain('tone-tertiary')
    const provider = buttons.find(b => b.attributes('data-provider') === 'google')!
    expect(provider.props('variant')).toBe('tonal')
    expect(provider.classes()).toContain('extra')
  })

  it('has a header that align does not centre, in the visual\'s scheme over a cover', () => {
    const wrapper = auth({ appName: 'Acme', layout: 'cover', align: 'center' }, {})
    const header = wrapper.get('header')
    expect(header.text()).toContain('Acme')
    expect(header.classes()).not.toContain('justify-center')
    expect(header.element.closest('[data-mz-scheme]')?.getAttribute('data-mz-scheme')).toBe('dark')
    const plain = auth({ appName: 'Acme', layout: 'plain' })
    expect(plain.find('header').exists()).toBe(false)
  })

  it('takes a provider\'s logo as SVG markup, and changes ours by id', () => {
    const wrapper = auth({
      providers: [
        { id: 'google', label: 'Google Workspace' },
        { id: 'acme', label: 'Acme ID', logo: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="10"><rect id="a" width="20" height="10"/></svg>' },
      ],
    })
    expect(wrapper.text()).toContain('Continue with Google Workspace')
    const svg = wrapper.get('[data-provider=acme] svg')
    expect(svg.attributes('viewBox')).toBe('0 0 20 10')
    expect(svg.find('rect').attributes('id')).toMatch(/-a$/)
  })
})
