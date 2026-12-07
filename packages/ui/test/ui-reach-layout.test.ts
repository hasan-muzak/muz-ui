import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import {
  MAccordion,
  MAlert,
  MAppLayout,
  MAuth,
  MBreadcrumb,
  MPageHeader,
  MPagination,
  MSidebar,
  MStepper,
  MTabs,
  MTimeline,
} from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

/** Every element in the page that carries `cls`. The classes are not Tailwind's, so nothing merges them away. */
function all(cls: string) {
  return [
    ...document.querySelectorAll<HTMLElement>(`.${cls}`),
  ]
}

/** A class is on the element it names, and not on a wrapper and its child as well. */
function once(cls: string) {
  for (const el of all(cls))
    expect(el.querySelector(`.${cls}`)).toBeNull()
}

describe('ui reaches the parts of the components inside: layout and navigation', () => {
  it('app layout: its bar, the bar\'s menu button, and the drawer', async () => {
    const wrapper = mount(MAppLayout, {
      props: {
        title: 'Overview',
        disableAnimation: true,
        ui: {
          frame: 'q-frame',
          appBar: 'q-bar',
          appBarTitle: 'q-bar-title',
          appBarMenu: 'q-menu',
          appBarMenuIcon: 'q-menu-icon',
          drawerContent: 'q-drawer',
        },
      },
      slots: {
        navigation: () => h(MSidebar, {
          items: [
            { title: 'Home', value: 'home' },
          ],
          disableAnimation: true,
        }),
        default: () => h('p', 'Content'),
      },
      ...withMuz(),
    })
    expect(all('q-frame')).toHaveLength(1)
    expect(all('q-bar')).toHaveLength(1)
    expect(all('q-bar')[0]!.querySelector('.q-bar-title')).not.toBeNull()
    expect(all('q-bar-title').map(el => el.textContent?.trim())).toEqual(['Overview'])
    const menu = all('q-menu')
    expect(menu).toHaveLength(1)
    expect(menu[0]!.getAttribute('aria-label')).toBe('Open navigation')
    expect(all('q-menu-icon')).toHaveLength(1)
    expect(all('q-menu-icon')[0]!.hasAttribute('data-mz-icon')).toBe(true)
    expect(menu[0]!.contains(all('q-menu-icon')[0]!)).toBe(true)
    once('q-menu-icon')

    await wrapper.get('button[aria-label="Open navigation"]').trigger('click')
    await settle()
    const drawer = document.querySelector('[role=dialog]')!
    expect(all('q-drawer')).toHaveLength(1)
    expect(drawer.contains(all('q-drawer')[0]!) || all('q-drawer')[0]!.contains(drawer)).toBe(true)
  })

  it('page header: the breadcrumb\'s parts and the back button\'s, its own boxes', () => {
    mount(MPageHeader, {
      props: {
        title: 'Invoices',
        icon: 'receipt_long',
        back: '/billing',
        breadcrumb: [
          { label: 'Billing', href: '#' },
          { label: 'Invoices' },
        ],
        ui: {
          breadcrumb: 'q-crumbs',
          breadcrumbLink: 'q-crumb-link',
          breadcrumbList: 'q-crumb-list',
          back: 'q-back',
          backIcon: 'q-back-icon',
          iconSymbol: 'q-symbol',
        },
      },
      ...withMuz(),
    })
    // The box around the breadcrumb, not the breadcrumb's own root as well.
    expect(all('q-crumbs')).toHaveLength(1)
    expect(all('q-crumbs')[0]!.tagName).toBe('DIV')
    expect(all('q-crumb-list')).toHaveLength(1)
    expect(all('q-crumb-list')[0]!.tagName).toBe('OL')
    expect(all('q-crumb-link').map(el => el.textContent?.trim())).toEqual(['Billing', 'Invoices'])
    expect(all('q-back')).toHaveLength(1)
    expect(all('q-back')[0]!.getAttribute('href')).toBe('/billing')
    expect(all('q-back-icon')).toHaveLength(1)
    expect(all('q-back')[0]!.contains(all('q-back-icon')[0]!)).toBe(true)
    expect(all('q-symbol')).toHaveLength(1)
    expect(all('q-symbol')[0]!.hasAttribute('data-mz-icon')).toBe(true)
  })

  it('breadcrumb: the icons in it and the menu of the pages left out', async () => {
    mount(MBreadcrumb, {
      props: {
        max: 3,
        separator: 'arrow',
        items: [
          { label: 'Drive', href: '#' },
          { label: 'Projects', href: '#' },
          { label: '2026', href: '#' },
          { label: 'Design', href: '#' },
          { label: 'Banana' },
        ],
        ui: { separatorIcon: 'q-sep', moreIcon: 'q-more', menuViewport: 'q-viewport' },
      },
      ...withMuz(),
    })
    // Drive, …, Design, Banana: three separators.
    expect(all('q-sep')).toHaveLength(3)
    expect(all('q-sep').every(el => el.hasAttribute('data-mz-icon'))).toBe(true)
    expect(all('q-more')).toHaveLength(1)
    all('q-more')[0]!.closest('button')!.click()
    await settle()
    expect(all('q-viewport')).toHaveLength(1)
    expect(all('q-viewport')[0]!.textContent).toContain('Projects')
  })

  it('pagination: the buttons\' parts and the select\'s, the box at the end', () => {
    mount(MPagination, {
      props: {
        total: 30,
        pageSizes: [10, 25],
        ui: {
          end: 'q-end',
          item: 'q-item',
          page: 'q-page',
          pageLabel: 'q-page-label',
          arrow: 'q-arrow',
          arrowIcon: 'q-arrow-icon',
          select: 'q-select',
          selectLabel: 'q-select-label',
        },
      },
      ...withMuz(),
    })
    expect(all('q-end')).toHaveLength(1)
    // Three pages and two arrows.
    expect(all('q-item')).toHaveLength(5)
    expect(all('q-item').every(el => el.tagName === 'LI')).toBe(true)
    expect(all('q-page').map(el => el.textContent?.trim())).toEqual(['1', '2', '3'])
    expect(all('q-page-label').map(el => el.textContent?.trim())).toEqual(['1', '2', '3'])
    expect(all('q-arrow')).toHaveLength(2)
    expect(all('q-arrow-icon')).toHaveLength(2)
    expect(all('q-arrow-icon').every(el => el.hasAttribute('data-mz-icon'))).toBe(true)
    expect(all('q-select')).toHaveLength(1)
    expect(all('q-select-label')).toHaveLength(1)
    once('q-page-label')
  })

  it('tabs: the parts of every tab and of its badge; a tab\'s own ui wins a conflict', () => {
    mount(MTabs, {
      props: {
        items: [
          {
            value: 'a',
            label: 'One',
            icon: 'home',
            badge: 3,
          },
          {
            value: 'b',
            label: 'Two',
            ui: { label: 'text-lg' },
          },
        ],
        ui: {
          label: 'q-label text-sm',
          iconSymbol: 'q-symbol',
          badgeLabel: 'q-badge-label',
          scrollIcon: 'q-scroll',
        },
      },
      ...withMuz(),
    })
    const labels = all('q-label')
    expect(labels.map(el => el.textContent?.trim())).toEqual(['One', 'Two'])
    expect(labels[0]!.classList).toContain('text-sm')
    expect(labels[1]!.classList).toContain('text-lg')
    expect(labels[1]!.classList).not.toContain('text-sm')
    expect(all('q-symbol')).toHaveLength(1)
    expect(all('q-symbol')[0]!.hasAttribute('data-mz-icon')).toBe(true)
    expect(all('q-badge-label').map(el => el.textContent?.trim())).toEqual(['3'])
  })

  it('timeline: the parts of every event and of its picture; an event\'s own ui wins a conflict', () => {
    mount(MTimeline, {
      props: {
        items: [
          { title: 'Placed', time: '09:12', icon: 'shopping_cart' },
          {
            title: 'Paid',
            avatar: { name: 'Ada Lovelace' },
          },
          {
            title: 'Shipped',
            ui: { title: 'text-lg' },
          },
        ],
        ui: {
          item: 'q-event',
          itemTitle: 'q-title text-sm',
          itemTime: 'q-time',
          itemIcon: 'q-icon',
          itemAvatar: 'q-avatar',
          itemAvatarInitials: 'q-initials',
        },
      },
      ...withMuz(),
    })
    expect(all('q-event')).toHaveLength(3)
    expect(all('q-event').every(el => el.tagName === 'LI')).toBe(true)
    const titles = all('q-title')
    expect(titles.map(el => el.textContent?.trim())).toEqual(['Placed', 'Paid', 'Shipped'])
    expect(titles[2]!.classList).toContain('text-lg')
    expect(titles[2]!.classList).not.toContain('text-sm')
    expect(all('q-time').map(el => el.textContent?.trim())).toEqual(['09:12'])
    expect(all('q-icon')).toHaveLength(1)
    expect(all('q-avatar')).toHaveLength(1)
    expect(all('q-initials')).toHaveLength(1)
    expect(all('q-initials')[0]!.textContent).toContain('A')
    once('q-avatar')
  })

  it('accordion: the parts of every item, before the item\'s own', () => {
    mount(MAccordion, {
      props: {
        items: [
          { title: 'General', content: 'A' },
          {
            title: 'Billing',
            content: 'B',
            ui: { title: 'text-lg' },
          },
        ],
        ui: { items: 'q-items', inner: 'q-inner', title: 'q-title text-sm' },
      },
      ...withMuz(),
    })
    expect(all('q-items')).toHaveLength(1)
    expect(all('q-inner')).toHaveLength(2)
    const titles = all('q-title')
    expect(titles.map(el => el.textContent?.trim())).toEqual(['General', 'Billing'])
    expect(titles[1]!.classList).toContain('text-lg')
    expect(titles[1]!.classList).not.toContain('text-sm')
  })

  it('stepper: the number, the icons and the line', () => {
    mount(MStepper, {
      props: {
        modelValue: 1,
        steps: [
          { label: 'Account' },
          { label: 'Workspace' },
          { label: 'Invite' },
        ],
        ui: { number: 'q-number', indicatorIcon: 'q-check', progress: 'q-progress' },
      },
      ...withMuz(),
    })
    // The first step is done: a check in place of its number.
    expect(all('q-check')).toHaveLength(1)
    expect(all('q-number').map(el => el.textContent?.trim())).toEqual(['2', '3'])
    expect(all('q-progress')).toHaveLength(2)
  })

  it('alert: the icon of the close button', () => {
    mount(MAlert, {
      props: {
        closable: true,
        title: 'Saved',
        ui: { closeIcon: 'q-close-icon' },
      },
      ...withMuz(),
    })
    expect(all('q-close-icon')).toHaveLength(1)
    expect(all('q-close-icon')[0]!.hasAttribute('data-mz-icon')).toBe(true)
    expect(all('q-close-icon')[0]!.closest('button')).not.toBeNull()
  })

  it('auth: the buttons, fields, divider and links inside', () => {
    mount(MAuth, {
      props: {
        appName: 'Acme',
        providers: ['google', 'github'],
        forgotPassword: true,
        disableAnimation: true,
        ui: {
          provider: 'q-provider',
          providerLabel: 'q-provider-label',
          field: 'q-field',
          input: 'q-input',
          inputLabel: 'q-input-label',
          submit: 'q-submit',
          divider: 'q-divider',
          dividerLabel: 'q-divider-label',
          link: 'q-link',
          forgotLink: 'q-forgot',
          appName: 'q-app',
        },
      },
      ...withMuz(),
    })
    expect(all('q-provider')).toHaveLength(2)
    expect(all('q-provider').every(el => el.tagName === 'BUTTON')).toBe(true)
    expect(all('q-provider-label')).toHaveLength(2)
    // Email and password.
    expect(all('q-field')).toHaveLength(2)
    expect(all('q-input')).toHaveLength(2)
    expect(all('q-input-label').map(el => el.textContent?.trim())).toEqual(['Email', 'Password'])
    expect(all('q-submit')).toHaveLength(1)
    expect(all('q-submit')[0]!.getAttribute('type')).toBe('submit')
    expect(all('q-divider')).toHaveLength(1)
    expect(all('q-divider-label').map(el => el.textContent?.trim())).toEqual(['or'])
    expect(all('q-forgot')).toHaveLength(1)
    expect(all('q-forgot')[0]!.classList).toContain('q-link')
    once('q-input-label')
  })
})
