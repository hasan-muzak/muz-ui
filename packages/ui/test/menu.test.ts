import type { ListEntry, MenuCloseEvent } from '../src/runtime'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MButton, MDialog, MDivider, MList, MListGroup, MListItem, MMenu } from '../src/runtime'
import { button, press, settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const entries: ListEntry[] = [
  { title: 'Overview', icon: 'dashboard', value: 'overview' },
  { type: 'divider' },
  {
    type: 'group',
    label: 'Workspace',
    items: [
      {
        title: 'Settings',
        value: 'settings',
        items: [
          { title: 'General', value: 'general' },
          { title: 'Billing', value: 'billing' },
        ],
      },
    ],
  },
]

function rows(root: ParentNode = document): HTMLElement[] {
  return [
    ...root.querySelectorAll<HTMLElement>('[data-mz-action]'),
  ]
}
const row = (title: string): HTMLElement => rows().find(el => el.querySelector('[id$="-title"]')!.textContent!.trim() === title)!

describe('mList', () => {
  it('renders items, groups and dividers as one list', () => {
    const wrapper = mount(MList, {
      props: { items: entries },
      ...withMuz(),
    })
    expect(wrapper.element.tagName).toBe('UL')
    for (const list of wrapper.element.parentElement!.querySelectorAll('ul'))
      expect([...list.children].every(child => child.tagName === 'LI')).toBe(true)
    const group = wrapper.findAll('ul').find(list => list.attributes('aria-labelledby'))!
    expect(document.getElementById(group.attributes('aria-labelledby')!)!.textContent!.trim()).toBe('Workspace')
  })

  it('is a button, a link, or a link of the router', () => {
    const RouterLink = defineComponent({
      props: ['to'],
      setup: (props, { slots }) => () => h('a', {
        'href': props.to,
        'aria-current': props.to === '/here'
          ? 'page'
          : undefined,
      }, slots.default?.()),
    })
    const options = withMuz()
    const wrapper = mount(MList, {
      slots: {
        default: () => [
          h(MListItem, { title: 'Button' }),
          h(MListItem, { title: 'Link', href: '#a' }),
          h(MListItem, { title: 'Off', href: '#b', disabled: true }),
          h(MListItem, { title: 'Page' }, {
            items: () => h(MListItem, { title: 'Here', to: '/here' }),
          }),
        ],
      },
      ...options,
      global: {
        ...options.global,
        components: { RouterLink },
      },
    })
    expect(rows(wrapper.element).map(el => [
      el.tagName,
      el.getAttribute('href'),
    ])).toEqual([
      ['BUTTON', null],
      ['A', '#a'],
      ['A', null],
      ['BUTTON', null],
      ['A', '/here'],
    ])
    return nextTick(() => expect(row('Page').getAttribute('aria-expanded')).toBe('true'))
  })

  it('selects one row, or several', async () => {
    const one = ref('a')
    const many = ref(['a'])
    const items = [
      { title: 'A', value: 'a' },
      { title: 'B', value: 'b' },
    ]
    mount(() => [
      h(MList, {
        'id': 'one',
        items,
        'modelValue': one.value,
        'onUpdate:modelValue': (value: any) => one.value = value,
      }),
      h(MList, {
        'id': 'many',
        'multiple': true,
        items,
        'modelValue': many.value,
        'onUpdate:modelValue': (value: any) => many.value = value,
      }),
    ], withMuz())
    await settle()
    const [first, second] = ['#one', '#many'].map(id => rows(document.querySelector(id)!))
    expect(first!.map(el => el.getAttribute('aria-current'))).toEqual(['true', null])
    first![1]!.click()
    second![1]!.click()
    await nextTick()
    expect(one.value).toBe('b')
    expect(many.value).toEqual(['a', 'b'])
    expect(second!.map(el => `${el.getAttribute('role')} ${el.getAttribute('aria-checked')}`)).toEqual(['checkbox true', 'checkbox true'])
    second![0]!.click()
    expect(many.value).toEqual(['b'])
  })

  it('folds, and is sent open when the current page is inside', async () => {
    const app = createSSRApp({
      render: () => h(MList, { items: entries, modelValue: 'billing' }),
    })
    app.use(createMuz())
    const html = await renderToString(app)
    expect(html).toContain('aria-expanded="true"')

    const opened = ref<any[]>([])
    mount(() => h(MList, {
      'items': entries,
      'opened': opened.value,
      'onUpdate:opened': (value: any) => opened.value = value,
    }), withMuz())
    await settle()
    expect(row('Settings').getAttribute('aria-expanded')).toBe('false')
    // Still in the page, for the server and for searching.
    expect(row('General').closest('[hidden]')).not.toBeNull()
    row('Settings').click()
    await settle()
    expect(opened.value).toEqual(['settings'])
    expect(row('Settings').getAttribute('aria-expanded')).toBe('true')
  })

  it('updates what is inside an item when the data changes', async () => {
    const items = ref<ListEntry[]>([
      {
        title: 'Parent',
        open: true,
        items: [
          { title: 'Old' },
        ],
      },
    ])
    mount(() => h(MList, { items: items.value }), withMuz())
    items.value = [
      {
        title: 'Parent',
        open: true,
        items: [
          { title: 'New' },
          { title: 'Newer' },
        ],
      },
    ]
    await settle()
    expect(row('Old')).toBeUndefined()
    expect(row('Newer')).toBeDefined()
  })

  it('gives a link with items a button for them', async () => {
    const wrapper = mount(MList, {
      props: {
        items: [
          {
            title: 'Docs',
            href: '#docs',
            items: [
              { title: 'Start' },
            ],
          },
        ],
      },
      ...withMuz(),
    })
    const toggle = wrapper.find('button[aria-expanded]')
    expect(row('Docs').tagName).toBe('A')
    expect(document.getElementById(toggle.attributes('aria-labelledby')!)!.textContent).toBe('Docs')
    await settle()
    await toggle.trigger('click')
    expect(toggle.attributes('aria-expanded')).toBe('true')
  })

  it('keeps names in a rail, and opens items as a menu that selects for the list', async () => {
    const page = ref('overview')
    mount(() => h(MList, {
      'rail': true,
      'items': entries,
      'modelValue': page.value,
      'onUpdate:modelValue': (value: any) => page.value = value,
      'disableAnimation': true,
    }), withMuz())
    await settle()
    expect(row('Overview').textContent).toContain('Overview')
    row('Settings').click()
    await vi.waitFor(() => expect(document.querySelector('[role="menu"]')).not.toBeNull())
    await settle()
    row('Billing').click()
    await settle()
    expect(page.value).toBe('billing')
    expect(row('Settings').parentElement!.hasAttribute('data-active')).toBe(true)
  })

  it('needs a list around a row', () => {
    expect(() => mount(MListItem, {
      props: { title: 'x' },
      ...withMuz(),
    })).toThrow('inside MList or MMenu')
  })
})

describe('mMenu', () => {
  const menus = (): HTMLElement[] => [
    ...document.querySelectorAll<HTMLElement>('[role="menu"]'),
  ]
  async function open(props: Record<string, unknown> = {}, content?: () => unknown) {
    const wrapper = mount(MMenu, {
      props: { disableAnimation: true, ...props } as any,
      slots: {
        trigger: () => h(MButton, null, () => 'Open'),
        ...(content
          ? { default: content }
          : {}),
      } as any,
      ...withMuz(),
    })
    await settle()
    button('Open').click()
    await vi.waitFor(() => expect(menus()).toHaveLength(1))
    await settle()
    return wrapper
  }

  it('opens, says what was chosen and leaves nothing behind', async () => {
    const onClick = vi.fn()
    const wrapper = await open({
      items: [
        { title: 'Copy', onClick },
        { title: 'Paste', disabled: true },
      ],
    })
    expect(menus()[0]!.getAttribute('aria-labelledby')).toBe(button('Open').id)
    expect(rows().map(el => el.getAttribute('role'))).toEqual(['menuitem', 'menuitem'])
    expect(row('Paste').getAttribute('aria-disabled')).toBe('true')
    row('Copy').click()
    await settle()
    expect(onClick).toHaveBeenCalledOnce()
    expect((wrapper.emitted('select')![0]![0] as any).title).toBe('Copy')
    expect((wrapper.emitted('close')![0]![0] as MenuCloseEvent).detail.reason).toBe('select')
    expect(menus()).toHaveLength(0)
    expect(wrapper.emitted('closed')).toHaveLength(1)
  })

  it('stays when told to, and says why it closes', async () => {
    const reasons: string[] = []
    let keep = true
    await open({
      onClose: (event: MenuCloseEvent) => {
        reasons.push(event.detail.reason)
        if (keep)
          event.preventDefault()
      },
    }, () => [
      h(MListItem, { title: 'Zoom', closeOnSelect: false }),
      h(MListItem, { title: 'Done' }),
    ])
    row('Zoom').click()
    await settle()
    expect(reasons).toEqual([])
    row('Done').click()
    await settle()
    await press('Escape')
    button('Open').click()
    await settle()
    expect(reasons).toEqual(['select', 'escape', 'trigger'])
    expect(menus()).toHaveLength(1)
    keep = false
    await press('Escape')
    expect(menus()).toHaveLength(0)
  })

  it('has radio items and checkboxes, and only checkboxes leave it open', async () => {
    const sort = ref('new')
    const columns = ref(['name'])
    const wrap = ref(false)
    await open({}, () => [
      h(MListGroup, {
        'label': 'Columns',
        'multiple': true,
        'modelValue': columns.value,
        'onUpdate:modelValue': (value: any) => columns.value = value,
      }, () => [
        h(MListItem, { value: 'name', title: 'Name' }),
        h(MListItem, { value: 'owner', title: 'Owner' }),
      ]),
      h(MDivider),
      h(MListItem, {
        'title': 'Wrap',
        'modelValue': wrap.value,
        'onUpdate:modelValue': (value: any) => wrap.value = value,
      }),
      h(MListGroup, {
        'label': 'Sort',
        'modelValue': sort.value,
        'onUpdate:modelValue': (value: any) => sort.value = value,
      }, () => [
        h(MListItem, { value: 'new', title: 'Newest' }),
        h(MListItem, { value: 'old', title: 'Oldest' }),
      ]),
    ])
    expect(rows().map(el => el.getAttribute('role')!.slice(8))).toEqual([
      'checkbox',
      'checkbox',
      'checkbox',
      'radio',
      'radio',
    ])
    expect(document.activeElement).toBe(row('Newest'))
    row('Owner').click()
    row('Wrap').click()
    await settle()
    expect(columns.value).toEqual(['name', 'owner'])
    expect(wrap.value).toBe(true)
    expect(row('Owner').getAttribute('aria-checked')).toBe('true')
    row('Oldest').click()
    await settle()
    expect(sort.value).toBe('old')
    expect(menus()).toHaveLength(0)
  })

  it('opens items inside an item as a submenu, and closes with it', async () => {
    const wrapper = await open({
      items: [
        {
          title: 'Share',
          items: [
            { title: 'Link' },
          ],
        },
      ],
    })
    expect(row('Share').getAttribute('aria-haspopup')).toBe('menu')
    row('Share').click()
    await vi.waitFor(() => expect(menus()).toHaveLength(2))
    await settle()
    row('Link').click()
    await settle()
    expect((wrapper.emitted('select')![0]![0] as any).title).toBe('Link')
    expect(menus()).toHaveLength(0)
  })

  it('gets focus back for a dialog that was opened from it', async () => {
    const confirm = ref(false)
    mount(() => [
      h(MMenu, { disableAnimation: true }, {
        trigger: () => h(MButton, null, () => 'Open'),
        default: () => h(MListItem, { title: 'More' }, {
          items: () => h(MListItem, {
            title: 'Delete',
            onClick: () => confirm.value = true,
          }),
        }),
      }),
      h(MDialog, {
        'open': confirm.value,
        'onUpdate:open': (value: boolean) => confirm.value = value,
        'title': 'Delete?',
        'disableAnimation': true,
      }),
    ], withMuz())
    await settle()
    button('Open').focus()
    button('Open').click()
    await vi.waitFor(() => expect(menus()).toHaveLength(1))
    await settle()
    row('More').click()
    await vi.waitFor(() => expect(menus()).toHaveLength(2))
    await settle()
    row('Delete').focus()
    row('Delete').click()
    await vi.waitFor(() => expect(document.querySelector('[role="dialog"]')).not.toBeNull())
    await settle()
    await press('Escape')
    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(button('Open'))
  })

  it('does not take part in the selection of a list it is in', async () => {
    const page = ref('a')
    mount(() => h(MList, {
      'modelValue': page.value,
      'onUpdate:modelValue': (value: any) => page.value = value,
    }, () => h(MListItem, { title: 'A', value: 'a' }, {
      actions: () => h(MMenu, {
        items: [
          { title: 'Rename', value: 'rename' },
        ],
        disableAnimation: true,
      }, {
        trigger: () => h(MButton, null, () => 'More'),
      }),
    })), withMuz())
    await settle()
    button('More').click()
    await vi.waitFor(() => expect(menus()).toHaveLength(1))
    await settle()
    expect(row('Rename').getAttribute('role')).toBe('menuitem')
    row('Rename').click()
    await settle()
    expect(page.value).toBe('a')
  })
})
