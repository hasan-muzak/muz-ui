import type { TreeItem, TreeProps, TreeValue } from '../src/runtime/components/tree/tree'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MTree } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const items: TreeItem[] = [
  {
    value: 'src',
    label: 'src',
    icon: 'folder',
    children: [
      {
        value: 'components',
        label: 'components',
        children: [
          { value: 'button', label: 'Button.vue' },
          { value: 'card', label: 'Card.vue' },
        ],
      },
      { value: 'main', label: 'main.ts', badge: 3 },
    ],
  },
  { value: 'readme', label: 'README.md' },
]

/** A tree whose models are kept, as `v-model` would. */
function create(props: Partial<TreeProps> & Record<string, unknown> = {}, options: object = {}) {
  const model = ref<TreeValue | TreeValue[] | undefined>(props.modelValue as TreeValue | undefined)
  const expanded = ref<TreeValue[]>((props.expanded as TreeValue[] | undefined) ?? [])
  const checked = ref<TreeValue[]>((props.checked as TreeValue[] | undefined) ?? [])
  const wrapper = mount(() => h(MTree, {
    'items': items,
    'aria-label': 'Files',
    'disableAnimation': true,
    ...props,
    'modelValue': model.value,
    'onUpdate:modelValue': (value: TreeValue | TreeValue[] | undefined) => {
      model.value = value
    },
    'expanded': expanded.value,
    'onUpdate:expanded': (value: TreeValue[]) => {
      expanded.value = value
    },
    'checked': checked.value,
    'onUpdate:checked': (value: TreeValue[]) => {
      checked.value = value
    },
  }), withMuz(options))
  return { wrapper, model, expanded, checked }
}

function rows() {
  return [
    ...document.querySelectorAll<HTMLElement>('[role=treeitem]'),
  ]
}
const row = (label: string) => rows().find(el => el.textContent!.includes(label))!
const labels = () => rows().map(el => el.querySelector('[class*=truncate]')!.textContent!.trim())
function key(el: HTMLElement, name: string): void {
  el.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }))
}

describe('mTree', () => {
  it('shows the top items, and opens and closes an item on a click', async () => {
    const { expanded } = create()
    expect(document.querySelector('[role=tree]')!.getAttribute('aria-label')).toBe('Files')
    expect(labels()).toEqual(['src', 'README.md'])
    expect(row('src').getAttribute('aria-expanded')).toBe('false')
    expect(row('README.md').hasAttribute('aria-expanded')).toBe(false)

    row('src').click()
    await settle()
    expect(expanded.value).toEqual(['src'])
    expect(labels()).toEqual([
      'src',
      'components',
      'main.ts',
      'README.md',
    ])
    expect(row('components').getAttribute('aria-level')).toBe('2')
    expect(row('src').getAttribute('aria-expanded')).toBe('true')

    row('src').click()
    await settle()
    expect(expanded.value).toEqual([])
    expect(labels()).toEqual(['src', 'README.md'])
  })

  it('moves with the arrow keys: right opens and goes in, left goes out and closes', async () => {
    const { expanded } = create()
    row('src').focus()
    key(row('src'), 'ArrowRight')
    await settle()
    expect(expanded.value).toEqual(['src'])
    key(row('src'), 'ArrowRight')
    await settle()
    expect(document.activeElement).toBe(row('components'))
    key(row('components'), 'ArrowDown')
    await settle()
    expect(document.activeElement).toBe(row('main.ts'))
    key(row('main.ts'), 'ArrowLeft')
    await settle()
    expect(document.activeElement).toBe(row('src'))
    key(row('src'), 'ArrowLeft')
    await settle()
    expect(expanded.value).toEqual([])
  })

  it('selects one row, or many, and none by default', async () => {
    const none = create()
    row('README.md').click()
    await settle()
    expect(none.model.value).toBeUndefined()
    expect(rows().some(el => el.getAttribute('aria-selected') === 'true')).toBe(false)
    none.wrapper.unmount()

    const single = create({ selection: 'single' })
    row('README.md').click()
    await settle()
    expect(single.model.value).toBe('readme')
    expect(row('README.md').getAttribute('aria-selected')).toBe('true')
    row('src').click()
    await settle()
    expect(single.model.value).toBe('src')
    single.wrapper.unmount()

    const many = create({
      selection: 'multiple',
      modelValue: ['src'],
    })
    expect(document.querySelector('[role=tree]')!.getAttribute('aria-multiselectable')).toBe('true')
    row('README.md').click()
    await settle()
    expect(many.model.value).toEqual(['src', 'readme'])
    row('src').click()
    await settle()
    expect(many.model.value).toEqual(['readme'])
  })

  it('checks an item with what is in it, and shows a parent partly checked', async () => {
    const { checked } = create({
      checkable: true,
      expanded: ['src', 'components'],
    })
    row('components').click()
    await settle()
    expect(checked.value).toEqual(expect.arrayContaining(['components', 'button', 'card']))
    expect(checked.value).not.toContain('src')
    expect(row('src').getAttribute('aria-checked')).toBe('mixed')
    expect(row('components').getAttribute('aria-checked')).toBe('true')
    // A click on a checkable row does not open or close it.
    expect(row('components').getAttribute('aria-expanded')).toBe('true')

    // Once all of its own are, the parent is too.
    row('main.ts').click()
    await settle()
    expect(checked.value).toContain('src')
    expect(row('src').getAttribute('aria-checked')).toBe('true')

    // Space checks from the keyboard.
    row('Card.vue').focus()
    key(row('Card.vue'), ' ')
    await settle()
    expect(checked.value).not.toContain('card')
    expect(checked.value).not.toContain('components')
    expect(checked.value).not.toContain('src')
    expect(row('components').getAttribute('aria-checked')).toBe('mixed')
    expect(row('src').getAttribute('aria-checked')).toBe('mixed')
  })

  it('checks one item at a time without propagate', async () => {
    const { checked } = create({
      checkable: true,
      propagate: false,
      expanded: ['src'],
    })
    row('src').click()
    await settle()
    expect(checked.value).toEqual(['src'])
    expect(row('components').getAttribute('aria-checked')).toBe('false')
  })

  it('loads children when an item first opens, and again after an error', async () => {
    let settleLoad: { resolve: (children: TreeItem[]) => void, reject: (error: Error) => void } | undefined
    const load = vi.fn(() => new Promise<TreeItem[]>((resolve, reject) => {
      settleLoad = { resolve, reject }
    }))
    const { expanded } = create({
      items: [
        { value: 'remote', label: 'Remote', hasChildren: true },
      ],
      load,
    })
    expect(row('Remote').getAttribute('aria-expanded')).toBe('false')
    row('Remote').click()
    await settle()
    expect(load).toHaveBeenCalledTimes(1)
    expect(row('Remote').getAttribute('aria-busy')).toBe('true')

    settleLoad!.reject(new Error('offline'))
    await settle()
    expect(document.body.textContent).toContain('Could not load')
    expect(expanded.value).toEqual([])
    expect(row('Remote').hasAttribute('aria-busy')).toBe(false)

    const retry = [
      ...row('Remote').querySelectorAll('button'),
    ].find(el => el.textContent!.trim() === 'Retry')!
    retry.click()
    await settle()
    expect(load).toHaveBeenCalledTimes(2)
    settleLoad!.resolve([
      { value: 'remote-1', label: 'Loaded one' },
    ])
    await settle()
    expect(labels()).toEqual(['Remote', 'Loaded one'])
    expect(document.body.textContent).not.toContain('Could not load')
    expect(expanded.value).toEqual(['remote'])

    // Loaded once: closing and opening again does not load again.
    row('Remote').click()
    await settle()
    row('Remote').click()
    await settle()
    expect(load).toHaveBeenCalledTimes(2)
  })

  it('filters: what matches, the items around it opened, and the match marked', async () => {
    const { expanded } = create({ filter: 'card' })
    await settle()
    expect(labels()).toEqual(['src', 'components', 'Card.vue'])
    expect(expanded.value).toEqual(expect.arrayContaining(['src', 'components']))
    expect(row('Card.vue').querySelector('mark')!.textContent).toBe('Card')
  })

  it('shows emptyText without items or matches', () => {
    create({ filter: 'nothing like it' })
    expect(document.querySelector('[role=tree]')).toBeNull()
    expect(document.body.textContent).toContain('Nothing found')
  })

  it('draws a guide for each open item above a row', () => {
    create({
      guides: true,
      expanded: ['src', 'components'],
      ui: { guide: 'x-guide' },
    })
    expect(row('Button.vue').querySelectorAll('.x-guide')).toHaveLength(2)
    expect(row('main.ts').querySelectorAll('.x-guide')).toHaveLength(1)
    expect(row('src').querySelectorAll('.x-guide')).toHaveLength(0)
  })

  it('leads to pages, and opens the items around the current one', async () => {
    create({
      items: [
        {
          value: 'docs',
          label: 'Docs',
          children: [
            {
              value: 'intro',
              label: 'Intro',
              href: '/intro',
              active: true,
            },
          ],
        },
      ],
    })
    const link = row('Intro')
    expect(link.tagName).toBe('A')
    expect(link.getAttribute('href')).toBe('/intro')
    expect(link.getAttribute('aria-current')).toBe('page')
  })

  it('takes its size from the provider, in both themes', () => {
    for (const theme of ['material', 'normal'] as const) {
      const { wrapper } = create({}, {
        theme,
        defaults: {
          MTree: { size: 'sm' },
        },
      })
      expect(row('src').classList.contains('min-h-7')).toBe(true)
      wrapper.unmount()
      const big = create({ size: 'xl' }, { theme })
      expect(row('src').classList.contains('min-h-14')).toBe(true)
      big.wrapper.unmount()
    }
  })

  it('ui reaches the parts of every row, and an item\'s own ui is added', () => {
    create({
      expanded: ['src'],
      checkable: true,
      items: [
        {
          ...items[0]!,
          ui: { label: 'x-own' },
        },
        items[1]!,
      ],
      ui: {
        root: 'x-root',
        tree: 'x-tree',
        row: 'x-row',
        toggle: 'x-toggle',
        toggleIcon: 'x-arrow',
        checkbox: 'x-checkbox',
        checkboxControl: 'x-control',
        icon: 'x-icon',
        label: 'x-label',
        badge: 'x-badge',
        ripple: 'x-ripple',
      },
    })
    expect(document.querySelector('.x-root')!.contains(document.querySelector('.x-tree'))).toBe(true)
    expect(document.querySelectorAll('.x-row')).toHaveLength(4)
    expect(document.querySelectorAll('.x-toggle')).toHaveLength(4)
    expect(document.querySelectorAll('.x-arrow')).toHaveLength(2)
    expect(document.querySelectorAll('.x-checkbox')).toHaveLength(4)
    expect(document.querySelectorAll('.x-control')).toHaveLength(4)
    expect(document.querySelectorAll('.x-icon')).toHaveLength(1)
    expect(document.querySelectorAll('.x-badge')[0]!.textContent).toBe('3')
    expect(document.querySelectorAll('.x-ripple')).toHaveLength(4)
    expect(row('src').querySelector('.x-label')!.classList.contains('x-own')).toBe(true)
    expect(row('README.md').querySelector('.x-own')).toBeNull()
  })

  it('renders only the rows in view with virtual', async () => {
    const many: TreeItem[] = Array.from({ length: 2000 }, (_, i) => ({ value: i, label: `Row ${i}` }))
    create({ items: many, virtual: true, class: 'h-64' })
    await settle()
    expect(document.querySelector('[role=tree]')).not.toBeNull()
    expect(rows().length).toBeLessThan(100)
  })

  it('renders on the server, with the current page open', async () => {
    const app = createSSRApp({
      render: () => h(MTree, {
        'aria-label': 'Files',
        'items': [
          {
            value: 'docs',
            label: 'Docs',
            children: [
              { value: 'intro', label: 'Intro', active: true },
            ],
          },
        ],
      }),
    })
    app.use(createMuz())
    const html = await renderToString(app)
    expect(html).toContain('role="tree"')
    expect(html).toContain('Intro')
    expect(html).toContain('aria-current="page"')
  })
})
