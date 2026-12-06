import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MButton, MIcon, MProvider, MRipple, useColorScheme } from '../src/runtime'
import { highlight, MCodeBlock } from '../src/runtime/code'

function withMuz(options = {}) {
  return {
    global: {
      plugins: [
        createMuz({ syncRoot: false, ...options }),
      ],
    },
  }
}

describe('mButton', () => {
  it('renders a native button with the Material recipe by default', () => {
    const wrapper = mount(MButton, {
      slots: { default: 'Save' },
      ...withMuz(),
    })
    expect(wrapper.element.tagName).toBe('BUTTON')
    expect(wrapper.attributes('type')).toBe('button')
    expect(wrapper.classes()).toEqual(expect.arrayContaining([
      'rounded-pill',
      'bg-tone',
      'text-on-tone',
      'tone-primary',
      'h-10.5',
      'text-sm',
    ]))
    expect(wrapper.text()).toBe('Save')
  })

  it('switches recipe with the theme', async () => {
    const muz = createMuz({ syncRoot: false, theme: 'normal' })
    const wrapper = mount(MButton, {
      slots: { default: 'Save' },
      global: {
        plugins: [muz],
      },
    })
    expect(wrapper.classes()).toContain('rounded-md')
    expect(wrapper.classes()).not.toContain('rounded-pill')
    muz.config.theme = 'material'
    await nextTick()
    expect(wrapper.classes()).toContain('rounded-pill')
  })

  it('maps variant, size and color to classes', () => {
    const wrapper = mount(MButton, {
      props: { variant: 'outlined', size: 'lg', color: 'error' },
      ...withMuz(),
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining([
      'border',
      'text-tone',
      'h-12',
      'text-sm',
      'tone-error',
    ]))
    expect(wrapper.classes()).not.toContain('bg-tone')
  })

  describe('with `to`', () => {
    /** A link of a router, which says what it is. */
    const routerLink = (name: string) => ({
      props: ['to'],
      setup(props: { to: string }, { slots }: any) {
        return () => h('a', { 'href': `/app${props.to}`, 'data-link': name }, slots.default?.())
      },
    })
    const link = (props: object, components: Record<string, object> = {}) => mount(MButton, {
      props,
      slots: { default: 'Open' },
      global: {
        plugins: [
          createMuz({ syncRoot: false }),
        ],
        components,
      },
    })

    it('is an anchor without a router', () => {
      const wrapper = link({ to: '/invoices' })
      expect(wrapper.element.tagName).toBe('A')
      expect(wrapper.attributes('href')).toBe('/invoices')
      expect(wrapper.attributes('type')).toBeUndefined()
    })

    it('goes through RouterLink, and NuxtLink before it', () => {
      expect(link({ to: '/invoices' }, {
        RouterLink: routerLink('router'),
      }).attributes()).toMatchObject({
        'href': '/app/invoices',
        'data-link': 'router',
      })
      expect(link({ to: '/invoices' }, {
        RouterLink: routerLink('router'),
        NuxtLink: routerLink('nuxt'),
      }).attributes('data-link')).toBe('nuxt')
    })

    it('leaves an address outside the app to a plain anchor when RouterLink would take it', () => {
      const wrapper = link({ to: 'https://example.com' }, {
        RouterLink: routerLink('router'),
      })
      expect(wrapper.attributes('href')).toBe('https://example.com')
      expect(wrapper.attributes('data-link')).toBeUndefined()
    })

    it('goes nowhere while disabled or loading', () => {
      for (const state of [
        { disabled: true },
        { loading: true },
      ]) {
        const wrapper = link({ to: '/invoices', ...state }, {
          RouterLink: routerLink('router'),
        })
        expect(wrapper.element.tagName).toBe('A')
        expect(wrapper.attributes('href')).toBeUndefined()
        expect(wrapper.attributes('aria-disabled')).toBe('true')
        expect(wrapper.attributes('tabindex')).toBe('-1')
      }
    })
  })

  it('merges `class` over recipe classes instead of appending it', () => {
    const wrapper = mount(MButton, {
      props: { class: 'absolute rounded-none' },
      ...withMuz(),
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['absolute', 'rounded-none']))
    expect(wrapper.classes()).not.toContain('relative')
    expect(wrapper.classes()).not.toContain('rounded-pill')
  })

  it('takes a radius that replaces the theme\'s, below `class`', () => {
    for (const theme of ['material', 'normal'] as const) {
      const classes = (props: object) => mount(MButton, {
        props,
        ...withMuz({ theme }),
      }).classes().filter(name => name.startsWith('rounded'))
      expect(classes({ radius: 'lg' })).toEqual(['rounded-lg'])
      expect(classes({ radius: 'full' })).toEqual(['rounded-pill'])
      expect(classes({ radius: 'lg', class: 'rounded-none' })).toEqual(['rounded-none'])
      expect(classes({})).toEqual([
        theme === 'material'
          ? 'rounded-pill'
          : 'rounded-md',
      ])
    }
    const viaDefaults = mount(MButton, withMuz({
      defaults: {
        MButton: { radius: 'sm' },
      },
    }))
    expect(viaDefaults.classes()).toContain('rounded-sm')
  })

  it('lets `ui.root` override recipe classes', () => {
    const wrapper = mount(MButton, {
      props: {
        ui: { root: 'rounded-none h-14' },
      },
      ...withMuz(),
    })
    expect(wrapper.classes()).toEqual(expect.arrayContaining(['rounded-none', 'h-14']))
    expect(wrapper.classes()).not.toContain('rounded-pill')
    expect(wrapper.classes()).not.toContain('h-10.5')
  })

  it('disables natively and marks the state for styling', () => {
    const wrapper = mount(MButton, {
      props: { disabled: true },
      ...withMuz(),
    })
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.attributes('data-disabled')).toBeDefined()
  })

  it('renders an inert anchor when disabled with href', () => {
    const wrapper = mount(MButton, {
      props: { href: '/x', disabled: true },
      ...withMuz(),
    })
    expect(wrapper.element.tagName).toBe('A')
    expect(wrapper.attributes('href')).toBeUndefined()
    expect(wrapper.attributes('aria-disabled')).toBe('true')
    expect(wrapper.attributes('tabindex')).toBe('-1')
    expect(wrapper.attributes('type')).toBeUndefined()
  })

  it('shows a spinner and reports busy while loading', () => {
    const wrapper = mount(MButton, {
      props: { loading: true, icon: 'save' },
      ...withMuz(),
    })
    expect(wrapper.attributes('aria-busy')).toBe('true')
    expect(wrapper.attributes('disabled')).toBeDefined()
    expect(wrapper.find('[data-mz-spinner]').exists()).toBe(true)
    expect(wrapper.text()).not.toContain('save')
  })

  it('renders leading and trailing icons', () => {
    const wrapper = mount(MButton, {
      props: { icon: 'add', trailingIcon: 'arrow_forward' },
      slots: { default: 'New' },
      ...withMuz(),
    })
    expect(wrapper.findAll('[data-mz-icon]').map(icon => icon.text())).toEqual(['add', 'arrow_forward'])
  })
})

describe('provider defaults', () => {
  it('app-level defaults apply when a prop is not passed', () => {
    const options = withMuz({
      defaults: {
        MButton: { variant: 'tonal', size: 'sm' },
      },
    })
    const plain = mount(MButton, options)
    expect(plain.classes()).toEqual(expect.arrayContaining(['bg-tone-tint', 'h-9']))
    const explicit = mount(MButton, {
      props: { variant: 'text' },
      ...options,
    })
    expect(explicit.classes()).not.toContain('bg-tone-tint')
    expect(explicit.classes()).toContain('h-9')
  })

  it('nested providers override theme, defaults and ripple for their subtree', () => {
    const wrapper = mount({
      render: () => h('div', [
        h(MButton, { id: 'outer' }, () => 'Outer'),
        h(MProvider, {
          theme: 'normal',
          defaults: {
            MButton: { color: 'success' },
          },
        }, () => h(MButton, { id: 'inner' }, () => 'Inner')),
      ]),
    }, withMuz())
    const outer = wrapper.get('#outer')
    const inner = wrapper.get('#inner')
    expect(outer.classes()).toContain('rounded-pill')
    expect(outer.find('[data-mz-ripple]').attributes('data-mz-ripple')).toBe('wave')
    expect(inner.classes()).toEqual(expect.arrayContaining(['rounded-md', 'tone-success']))
    expect(inner.find('[data-mz-ripple]').exists()).toBe(false)
  })
})

describe('mProvider', () => {
  it('writes only the attributes and tokens it was given', () => {
    const wrapper = mount(MProvider, {
      props: {
        scheme: 'dark',
        tokens: { 'color-primary': '#00b96b', 'shape-md': '2px' },
        icons: { weight: 300 },
      },
      ...withMuz(),
    })
    expect(wrapper.attributes('data-mz-scheme')).toBe('dark')
    expect(wrapper.attributes('data-mz-theme')).toBeUndefined()
    expect(wrapper.attributes('data-mz-shape')).toBeUndefined()
    const style = wrapper.attributes('style')!
    expect(style).toContain('--mz-color-primary: #00b96b')
    expect(style).toContain('--mz-shape-md: 2px')
    expect(style).toContain('--mz-icon-weight: 300')
  })
})

describe('mIcon', () => {
  it('is decorative by default and uses the configured symbol family', () => {
    const wrapper = mount(MIcon, {
      props: { name: 'home' },
      ...withMuz({
        icons: { style: 'rounded' },
      }),
    })
    expect(wrapper.text()).toBe('home')
    expect(wrapper.attributes('data-mz-icon')).toBe('rounded')
    expect(wrapper.attributes('aria-hidden')).toBe('true')
    expect(wrapper.attributes('role')).toBeUndefined()
    expect(wrapper.attributes('style')).toBeUndefined()
  })

  it('exposes fill, weight, grade and size as inline values', () => {
    const wrapper = mount(MIcon, {
      props: {
        name: 'star',
        fill: true,
        weight: 600,
        grade: -25,
        size: 32,
        label: 'Favourite',
      },
      ...withMuz(),
    })
    const style = wrapper.attributes('style')!
    expect(style).toContain('font-size: 2rem')
    expect(style).toContain('--mz-icon-fill: 1')
    expect(style).toContain('--mz-icon-weight: 600')
    expect(style).toContain('--mz-icon-grade: -25')
    expect(wrapper.attributes('role')).toBe('img')
    expect(wrapper.attributes('aria-label')).toBe('Favourite')
    expect(wrapper.attributes('aria-hidden')).toBeUndefined()
  })
})

describe('mRipple', () => {
  it.each([
    ['wave', true],
    ['sweep', false],
  ] as const)('%s mode renders the right layers', (mode, hasWave) => {
    const wrapper = mount({
      render: () => h('button', { class: 'relative' }, [
        h(MRipple),
      ]),
    }, withMuz({ ripple: mode }))
    const layer = wrapper.get('[data-mz-ripple]')
    expect(layer.attributes('data-mz-ripple')).toBe(mode)
    expect(layer.element.children.length).toBe(hasWave ? 1 : 0)
  })

  it('renders nothing when ripples are off', () => {
    const wrapper = mount({
      render: () => h('button', [
        h(MRipple),
      ]),
    }, withMuz({ ripple: 'none' }))
    expect(wrapper.find('[data-mz-ripple]').exists()).toBe(false)
  })

  it('starts a press wave on pointer down and clears it after release', async () => {
    const wrapper = mount({
      render: () => h('button', { class: 'relative' }, [
        h(MRipple),
      ]),
    }, {
      attachTo: document.body,
      ...withMuz(),
    })
    await nextTick()
    const wave = wrapper.get('[data-mz-ripple] > span')
    const down = new PointerEvent('pointerdown', {
      isPrimary: true,
      buttons: 1,
      pointerType: 'mouse',
      clientX: 4,
      clientY: 4,
    })
    wrapper.element.dispatchEvent(down)
    await nextTick()
    expect(wave.attributes('data-pressed')).toBeDefined()
    wrapper.element.dispatchEvent(new MouseEvent('click'))
    await new Promise(resolve => setTimeout(resolve, 260))
    expect(wave.attributes('data-pressed')).toBeUndefined()
    wrapper.unmount()
  })
})

describe('server rendering', () => {
  const App = {
    render: () => h(MProvider, { shape: 'sharp' }, () => [
      h(MButton, { icon: 'add', variant: 'tonal' }, () => 'Create'),
      h(MIcon, { name: 'home', fill: true }),
    ]),
  }

  it('renders to a string without touching the DOM', async () => {
    const app = createSSRApp(App)
    app.use(createMuz({ theme: 'material' }))
    const html = await renderToString(app)
    expect(html).toContain('data-mz-shape="sharp"')
    expect(html).toContain('bg-tone-tint')
    expect(html).toContain('data-mz-ripple="wave"')
    expect(html).toContain('>add</span>')
  })

  it('hydrates the server markup without mismatches', async () => {
    const server = createSSRApp(App)
    server.use(createMuz({ theme: 'material' }))
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    document.body.appendChild(container)

    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz({ theme: 'material' }))
    client.mount(container)
    await nextTick()

    expect(warnings).toEqual([])
    expect(container.querySelector('button')?.textContent).toContain('Create')
    client.unmount()
    container.remove()
  })
})

describe('colour scheme during hydration', () => {
  const Toggle = {
    setup() {
      const scheme = useColorScheme()
      return () => h('button', { 'id': 'toggle', 'data-scheme': scheme.resolved.value }, scheme.preference.value)
    },
  }

  it('renders the configured default until hydrated, then the stored choice', async () => {
    const server = createSSRApp(Toggle)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    expect(container.innerHTML).toContain('data-scheme="light"')

    // The visitor chose dark on an earlier visit.
    localStorage.setItem('mz-color-scheme', 'dark')
    document.body.appendChild(container)
    const warnings: unknown[][] = []
    const client = createSSRApp(Toggle)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz())
    client.mount(container)
    expect(warnings).toEqual([])

    await nextTick()
    const button = container.querySelector('#toggle')!
    expect(button.getAttribute('data-scheme')).toBe('dark')
    expect(button.textContent).toBe('dark')

    client.unmount()
    container.remove()
    localStorage.clear()
    document.documentElement.className = ''
  })
})

describe('mCodeBlock', () => {
  const code = '<MButton variant="tonal">Save</MButton>'

  it('highlights with the colours of both schemes as custom properties and escapes the source', () => {
    const html = highlight(code, 'vue')
    expect(html).toContain('--shiki-dark:')
    expect(html).not.toContain('<MButton')
    expect(html).toContain('MButton')
  })

  it('highlights template fragments and every built-in language', () => {
    for (const lang of [
      'vue',
      'vue-html',
      'html',
      'css',
      'js',
      'ts',
      'json',
      'bash',
    ])
      expect(highlight('<a href="x">y</a> { "a": 1 }', lang), lang).toContain('class="line"')
    expect(highlight(code, 'vue-html')).toContain('--shiki-dark:')
  })

  it('falls back to escaped plain text for an unknown language', () => {
    expect(highlight('<b>x</b>', 'klingon')).toContain('&lt;b&gt;x&lt;/b&gt;')
  })

  it('renders filename, code and a copy button', () => {
    const wrapper = mount(MCodeBlock, {
      props: { code, filename: 'App.vue' },
      ...withMuz(),
    })
    expect(wrapper.text()).toContain('App.vue')
    expect(wrapper.find('pre').text()).toBe(code)
    expect(wrapper.find('button').attributes('aria-label')).toBe('Copy code')
    // The copy button's root sits in the corner: its own `relative` gives way.
    const corner = wrapper.find('button').element.parentElement!.classList
    expect(corner).toContain('absolute')
    expect(corner).not.toContain('relative')
    expect(mount(MCodeBlock, {
      props: { code, copyable: false },
      ...withMuz(),
    }).find('button').exists()).toBe(false)
  })

  it('renders identical markup on the server and hydrates cleanly', async () => {
    const App = {
      render: () => h(MCodeBlock, { code, lang: 'vue' }),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    expect(container.innerHTML).toContain('--shiki-dark:')
    document.body.appendChild(container)
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz())
    client.mount(container)
    await nextTick()
    expect(warnings).toEqual([])
    client.unmount()
    container.remove()
  })
})
