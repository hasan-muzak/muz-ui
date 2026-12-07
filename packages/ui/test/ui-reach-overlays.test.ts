import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import {
  createSnackbarQueue,
  MButton,
  MCommandCenter,
  MDialog,
  MDrawer,
  MListItem,
  MMenu,
  MNotifications,
  MPopover,
  MSnackbar,
  MSnackbarHost,
  MTooltip,
} from '../src/runtime'
import { button, settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

/** Every element in the page, also in a portal, that carries `cls`. */
function all(cls: string): Element[] {
  return [
    ...document.querySelectorAll(`.${cls}`),
  ]
}
function one(cls: string): Element {
  const found = all(cls)
  expect(found, cls).toHaveLength(1)
  return found[0]!
}

describe('ui reaches the parts of the overlays, in their portal', () => {
  it('dialog: its overlay, the close button and its icon', async () => {
    mount(MDialog, {
      props: {
        open: true,
        title: 'T',
        description: 'D',
        closable: true,
        disableAnimation: true,
        ui: {
          overlay: 'x-overlay',
          title: 'x-title',
          close: 'x-close',
          closeIcon: 'x-close-icon',
        },
      } as any,
      ...withMuz(),
    })
    await settle()
    expect(one('x-overlay').parentElement).not.toBeNull()
    expect(one('x-title').textContent).toBe('T')
    expect(one('x-close').tagName).toBe('BUTTON')
    expect(one('x-close-icon').hasAttribute('data-mz-icon')).toBe(true)
    expect(one('x-close').contains(one('x-close-icon'))).toBe(true)
  })

  it('the glyph in an icon wrapper is a part of its own', async () => {
    mount(MDialog, {
      props: {
        open: true,
        title: 'T',
        icon: 'delete',
        disableAnimation: true,
        ui: { icon: 'x-icon', iconSymbol: 'x-symbol' },
      } as any,
      ...withMuz(),
    })
    mount(MCommandCenter, {
      props: {
        inline: true,
        disableAnimation: true,
        groups: [
          {
            items: [
              { label: 'Home', icon: 'home', color: 'primary' },
            ],
          },
        ],
        ui: { leadSymbol: 'x-lead', circleSymbol: 'x-circle' },
      } as any,
      ...withMuz(),
    })
    await settle()
    expect(one('x-icon').contains(one('x-symbol'))).toBe(true)
    expect(one('x-symbol').hasAttribute('data-mz-icon')).toBe(true)
    expect(one('x-lead').hasAttribute('data-mz-icon')).toBe(true)
    expect(one('x-circle').hasAttribute('data-mz-icon')).toBe(true)
  })

  it('drawer: the content around the panel and the close icon', async () => {
    mount(MDrawer, {
      props: {
        open: true,
        title: 'T',
        closable: true,
        disableAnimation: true,
        ui: { content: 'x-content', closeIcon: 'x-close-icon' },
      } as any,
      ...withMuz(),
    })
    await settle()
    expect(one('x-content').contains(one('x-close-icon'))).toBe(true)
    expect(one('x-content').textContent).toContain('T')
  })

  it('popover: the close icon and the arrow', async () => {
    mount(MPopover, {
      props: {
        open: true,
        title: 'T',
        closable: true,
        arrow: true,
        disableAnimation: true,
        ui: { root: 'x-root', closeIcon: 'x-close-icon', arrow: 'x-arrow' },
      } as any,
      slots: {
        trigger: () => h(MButton, null, () => 'Open'),
      },
      ...withMuz(),
    })
    await settle()
    expect(one('x-root').contains(one('x-close-icon'))).toBe(true)
    expect(all('x-arrow').length).toBeGreaterThan(0)
  })

  it('tooltip: the bubble and its arrow', async () => {
    mount(MTooltip, {
      props: {
        text: 'Hint',
        open: true,
        arrow: true,
        disableAnimation: true,
        ui: { root: 'x-root', arrow: 'x-arrow' },
      } as any,
      slots: {
        default: () => h(MButton, null, () => 'Save'),
      },
      ...withMuz(),
    })
    await vi.waitFor(() => expect(all('x-root')).toHaveLength(1))
    expect(one('x-root').textContent).toContain('Hint')
    expect(all('x-arrow').length).toBeGreaterThan(0)
  })

  it('menu: the parts of its rows, under item', async () => {
    mount(MMenu, {
      props: {
        disableAnimation: true,
        ui: { root: 'x-root', itemTitle: 'x-item-title' },
      } as any,
      slots: {
        trigger: () => h(MButton, null, () => 'Open'),
        default: () => [
          h(MListItem, { title: 'One' }),
          h(MListItem, { title: 'Two' }),
        ],
      } as any,
      ...withMuz(),
    })
    await settle()
    button('Open').click()
    await vi.waitFor(() => expect(all('x-root')).toHaveLength(1))
    expect(all('x-item-title').map(el => el.textContent)).toEqual(['One', 'Two'])
  })

  it('snackbar: its action buttons under action, the spinner under spinner', () => {
    mount(MSnackbar, {
      props: {
        title: 'T',
        action: [
          { label: 'Undo' },
        ],
        closable: true,
        ui: { action: 'x-action', actionLabel: 'x-action-label', closeIcon: 'x-close-icon' },
      } as any,
      ...withMuz(),
    })
    expect(one('x-action').tagName).toBe('BUTTON')
    expect(one('x-action-label').textContent).toBe('Undo')
    one('x-close-icon')
    mount(MSnackbar, {
      props: {
        title: 'T',
        loading: true,
        ui: { spinner: 'x-spinner', spinnerArc: 'x-arc' },
      } as any,
      ...withMuz(),
    })
    expect(one('x-spinner').contains(one('x-arc'))).toBe(true)
  })

  it('snackbar host: every snackbar it shows, under snackbar', async () => {
    const queue = createSnackbarQueue()
    mount(MSnackbarHost, {
      props: {
        queue,
        ui: { live: 'x-live', snackbar: 'x-bar', snackbarTitle: 'x-title' },
      } as any,
      ...withMuz(),
    })
    queue.show('a')
    queue.show({
      title: 'b',
      ui: { title: 'x-own' },
    } as any)
    await vi.waitFor(() => expect(all('x-bar')).toHaveLength(2))
    one('x-live')
    // What a snackbar is given itself is added to what the host gives every one.
    expect(all('x-title').map(el => el.textContent!.trim())).toEqual(['a', 'b'])
    expect(one('x-own').classList.contains('x-title')).toBe(true)
  })

  it('command center: the parts of what is inside, also in its dialog', async () => {
    mount(MCommandCenter, {
      props: {
        open: true,
        disableAnimation: true,
        groups: [
          {
            label: 'Go',
            items: [
              { label: 'Home', icon: 'home', shortcut: 'g h' },
            ],
          },
        ],
        ui: {
          dialogOverlay: 'x-overlay',
          dialogBody: 'x-body',
          itemTitle: 'x-item-title',
          itemIcon: 'x-item-icon',
          itemKbd: 'x-kbd',
          hintKbdKey: 'x-hint-key',
        },
      } as any,
      ...withMuz(),
    })
    await settle()
    one('x-overlay')
    expect(one('x-body').querySelector('input[type=search]')).not.toBeNull()
    expect(one('x-item-title').textContent).toBe('Home')
    one('x-item-icon')
    one('x-kbd')
    expect(all('x-hint-key').length).toBeGreaterThan(0)
  })

  it('notifications: the parts of its popover, tabs and buttons', async () => {
    mount(MNotifications, {
      props: {
        items: [
          { title: 'Deploy done', read: false, time: 0 },
        ],
        now: 0,
        disableAnimation: true,
        ui: {
          popover: 'x-popover',
          popoverBody: 'x-popover-body',
          bell: 'x-bell',
          bellIcon: 'x-bell-icon',
          tab: 'x-tab',
          tabsList: 'x-list',
          itemTitle: 'x-item-title',
        },
      } as any,
      ...withMuz(),
    })
    await settle()
    expect(one('x-bell').contains(one('x-bell-icon'))).toBe(true)
    ;(one('x-bell') as HTMLElement).click()
    await vi.waitFor(() => expect(all('x-popover')).toHaveLength(1))
    expect(one('x-popover').contains(one('x-popover-body'))).toBe(true)
    expect(all('x-tab')).toHaveLength(2)
    one('x-list')
    expect(one('x-item-title').textContent).toContain('Deploy done')
  })
})
