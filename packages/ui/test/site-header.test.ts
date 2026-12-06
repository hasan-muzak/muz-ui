import type { SiteNavItem } from '../src/runtime'
import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, createSSRApp, defineComponent, h, nextTick, provide } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MSiteHeader } from '../src/runtime'
import { siteHeaderMaterial } from '../src/runtime/components/site-header/site-header.material'
import { siteHeaderNormal } from '../src/runtime/components/site-header/site-header.normal'
import { LANDING_LOOK } from '../src/runtime/utils/landing'
import { button, settle, withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const ITEMS: SiteNavItem[] = [
  {
    label: 'Products',
    value: 'products',
    layout: 'featured',
    groups: [
      {
        label: 'Platform',
        links: [
          {
            label: 'Compute',
            description: 'Containers.',
            icon: 'memory',
            href: '#compute',
          },
          { label: 'Storage', href: '#storage' },
        ],
      },
    ],
    featured: { title: 'Acme 3.0', label: 'Read more', href: '#launch' },
    footer: {
      label: 'Build with',
      links: [
        { label: 'CLI', href: '#cli' },
      ],
    },
  },
  {
    label: 'Resources',
    value: 'resources',
    links: [
      { label: 'Docs', href: '#docs' },
      { label: 'Status', href: 'https://status.example.com', external: true },
    ],
  },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Blog', href: '#blog', active: true },
]

function trigger(label: string): HTMLButtonElement {
  return [
    ...document.querySelectorAll<HTMLButtonElement>('nav button[aria-expanded]'),
  ].find(el => el.textContent!.includes(label))!
}

describe('mSiteHeader', () => {
  it('is a header with a named navigation, the brand and links', () => {
    const wrapper = mount(MSiteHeader, {
      props: { items: ITEMS, brand: 'Acme', logo: 'deployed_code' },
      ...withMuz(),
    })
    expect(wrapper.element.tagName).toBe('HEADER')
    const nav = wrapper.get('nav')
    expect(nav.attributes('aria-label')).toBe('Main')
    const brand = wrapper.get('a[href="/"]')
    expect(brand.text()).toContain('Acme')
    // Without a router a `to` is an anchor; `active` marks the current page.
    expect(wrapper.get('a[href="/pricing"]').text()).toBe('Pricing')
    expect(wrapper.get('a[href="#blog"]').attributes('aria-current')).toBe('page')
    expect(trigger('Products').getAttribute('aria-expanded')).toBe('false')
    expect(wrapper.attributes('data-look')).toBe('lined')
  })

  it('goes through the router', () => {
    const { global, ...rest } = withMuz()
    const RouterLink = {
      props: ['to'],
      render(this: any) { return h('a', { href: `/app${this.to}` }, this.$slots.default()) },
    }
    const wrapper = mount(MSiteHeader, {
      ...rest,
      global: {
        ...global,
        components: { RouterLink },
      },
      props: { items: ITEMS, brand: 'Acme' },
    })
    expect(wrapper.find('a[href="/app/"]').exists()).toBe(true)
    expect(wrapper.find('a[href="/app/pricing"]').exists()).toBe(true)
  })

  it('opens a mega menu with its links, the featured card and the footer', async () => {
    const wrapper = mount(MSiteHeader, {
      props: { items: ITEMS },
      ...withMuz(),
    })
    await settle()
    trigger('Products').click()
    await settle()
    expect(trigger('Products').getAttribute('aria-expanded')).toBe('true')
    expect(wrapper.emitted('update:value')?.at(-1)).toEqual(['products'])
    const panel = document.getElementById(trigger('Products').getAttribute('aria-controls')!)!
    expect(panel.querySelector('a[href="#compute"]')!.textContent).toContain('Containers.')
    expect(panel.querySelector('a[href="#launch"]')!.textContent).toContain('Acme 3.0')
    expect(panel.querySelector('a[href="#cli"]')).not.toBeNull()
    // A small menu is a list; an outside link opens a new tab.
    trigger('Resources').click()
    await settle()
    const list = document.getElementById(trigger('Resources').getAttribute('aria-controls')!)!
    const status = list.querySelector('a[href="https://status.example.com"]')!
    expect(status.getAttribute('target')).toBe('_blank')
    expect(status.getAttribute('rel')).toContain('noopener')
  })

  it('goes into a menu with the down arrow and back to its item with Escape', async () => {
    mount(MSiteHeader, {
      props: { items: ITEMS, value: 'products' },
      ...withMuz(),
    })
    await settle()
    const item = trigger('Products')
    item.focus()
    item.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }))
    await settle()
    expect(document.activeElement?.getAttribute('href')).toBe('#compute')
    document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }))
    await settle()
    expect(item.getAttribute('aria-expanded')).toBe('false')
    expect(document.activeElement).toBe(item)
  })

  it('moves between items with the side arrows', async () => {
    mount(MSiteHeader, {
      props: { items: ITEMS },
      ...withMuz(),
    })
    await settle()
    trigger('Products').focus()
    trigger('Products').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }))
    await settle()
    expect(document.activeElement).toBe(trigger('Resources'))
  })

  it('takes a whole menu from a slot, with a way to close it', async () => {
    const wrapper = mount(MSiteHeader, {
      props: {
        items: [
          { label: 'Company', value: 'company' },
        ],
      },
      slots: {
        'panel-company': ({ close }: { close: () => void }) => h('button', { id: 'own', onClick: close }, 'Careers'),
      },
      ...withMuz(),
    })
    await settle()
    trigger('Company').click()
    await settle()
    const own = document.getElementById('own')!
    expect(own.textContent).toBe('Careers')
    own.click()
    await settle()
    expect(wrapper.emitted('update:value')?.at(-1)).toEqual([''])
  })

  it('opens a drawer with the same items and the actions, and closes it after a link', async () => {
    const wrapper = mount(MSiteHeader, {
      props: { items: ITEMS, brand: 'Acme' },
      slots: {
        actions: () => h('a', { href: '#start', class: 'cta' }, 'Start'),
      },
      ...withMuz(),
    })
    button('Open menu').click()
    await settle()
    const dialog = document.querySelector('[role="dialog"]')!
    expect(dialog.textContent).toContain('Acme')
    expect(dialog.textContent).toContain('Products')
    expect(dialog.querySelector('a[href="#blog"]')).not.toBeNull()
    expect(dialog.querySelector('a.cta')).not.toBeNull()
    dialog.querySelector<HTMLAnchorElement>('a[href="#blog"]')!.click()
    await settle()
    expect(wrapper.emitted('update:menuOpen')?.at(-1)).toEqual([false])
  })

  it('shows an announcement that its close button removes, unless it is kept', async () => {
    let keep = true
    const wrapper = mount(MSiteHeader, {
      props: {
        items: ITEMS,
        announcement: {
          label: 'Acme 3.0 is out.',
          badge: 'New',
          href: '#post',
          linkLabel: 'Read more',
        },
        onAnnouncementClose: (event: Event) => keep && event.preventDefault(),
      },
      ...withMuz({ disableAnimation: true }),
    })
    expect(wrapper.text()).toContain('Acme 3.0 is out.')
    expect(wrapper.get('a[href="#post"]').text()).toContain('Read more')
    button('Dismiss').click()
    await settle()
    expect(wrapper.emitted('update:announcementOpen')).toBeUndefined()
    keep = false
    button('Dismiss').click()
    await settle()
    expect(wrapper.emitted('update:announcementOpen')?.at(-1)).toEqual([false])
  })

  it('takes the look of the frame around it, and its own wins', () => {
    const Frame = defineComponent({
      props: { look: String },
      setup(props, { slots }) {
        provide(LANDING_LOOK, computed(() => 'soft' as const))
        return () => slots.default?.()
      },
    })
    const wrapper = mount(() => h(Frame, null, () => [
      h(MSiteHeader, { id: 'inherits' }),
      h(MSiteHeader, { id: 'own', look: 'contrast' }),
    ]), withMuz())
    expect(wrapper.get('#inherits').attributes('data-look')).toBe('soft')
    expect(wrapper.get('#own').attributes('data-look')).toBe('contrast')
    // Contrast is a dark band, whatever the page is.
    expect(wrapper.find('#own [data-mz-scheme="dark"]').exists()).toBe(true)
    expect(wrapper.find('#inherits [data-mz-scheme]').exists()).toBe(false)
  })

  it('gets a background once its box scrolls, and slides away going down', async () => {
    const wrapper = mount(() => h('div', { id: 'box', style: 'overflow-y: auto; height: 200px' }, [
      h(MSiteHeader, { items: ITEMS, hideOnScroll: true }),
      h('div', { style: 'height: 2000px' }),
    ]), withMuz())
    await settle()
    const box = wrapper.get('#box').element as HTMLElement
    const header = wrapper.get('header')
    expect(header.attributes('data-scrolled')).toBeUndefined()
    box.scrollTop = 400
    box.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(header.attributes('data-scrolled')).toBe('')
    expect(header.attributes('data-away')).toBe('')
    box.scrollTop = 300
    box.dispatchEvent(new Event('scroll'))
    await nextTick()
    expect(header.attributes('data-away')).toBeUndefined()
  })

  it('sends the server the top of the page, with links and no scroll state', async () => {
    const app = createSSRApp({
      render: () => h(MSiteHeader, {
        items: ITEMS,
        brand: 'Acme',
        announcement: 'Hello',
        look: 'cards',
      }),
    })
    app.use(createMuz({ syncRoot: false }))
    const html = await renderToString(app)
    expect(html).toContain('<header')
    expect(html).toContain('aria-label="Main"')
    expect(html).toContain('href="/pricing"')
    expect(html).toContain('Hello')
    expect(html).not.toContain('data-scrolled')
    expect(html).not.toContain('--mz-site-announcement:')
  })

  it('has the same parts and variants in both themes', () => {
    expect(Object.keys(siteHeaderNormal.slots ?? {})).toEqual(Object.keys(siteHeaderMaterial.slots ?? {}))
    const variants = (recipe: typeof siteHeaderMaterial) => Object.fromEntries(Object.entries(recipe.variants ?? {}).map(([name, values]) => [
      name,
      Object.keys(values as object),
    ]))
    expect(variants(siteHeaderNormal)).toEqual(variants(siteHeaderMaterial))
  })
})
