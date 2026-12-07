import type { KanbanCard, KanbanColumn } from '../src/runtime/components/kanban/kanban'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MKanban } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

/** With the real `TransitionGroup`, which Vue Test Utils stubs: the cards are in a `ul`. */
function withBoard(muz = {}) {
  const options = withMuz(muz)
  return {
    ...options,
    global: {
      ...options.global,
      stubs: { TransitionGroup: false },
    },
  }
}

function board(): KanbanColumn[] {
  return [
    {
      key: 'todo',
      title: 'To do',
      color: 'info',
      limit: 2,
      items: [
        {
          id: 1,
          title: 'Plan',
          description: 'What and when',
          tags: [
            'Docs',
            { label: 'Urgent', color: 'error' },
          ],
          avatar: 'Ada Lovelace',
        },
        { id: 2, title: 'Build' },
        { id: 3, title: 'Review', disabled: true },
      ],
    },
    {
      key: 'doing',
      title: 'Doing',
      items: [
        { id: 4, title: 'Test' },
      ],
    },
    { key: 'done', title: 'Done', items: [] },
  ]
}

function control(props: Record<string, unknown> = {}, muz = {}) {
  const model = ref<KanbanColumn[]>(board())
  const moves: unknown[] = []
  const clicks: unknown[] = []
  const wrapper = mount(() => h(MKanban, {
    'disableAnimation': true,
    ...props,
    'modelValue': model.value,
    'onUpdate:modelValue': (value: KanbanColumn[]) => {
      model.value = value
    },
    'onMove': (move: unknown) => moves.push(move),
    'onCardClick': (card: KanbanCard, column: KanbanColumn) => clicks.push([card.title, column.key]),
  }), withBoard(muz))
  return { model, moves, clicks, wrapper }
}

const columns = (model: { value: KanbanColumn[] }) => model.value.map(column => `${column.key}:${column.items.map(card => card.title).join(',')}`).join(' ')
function shown() {
  return [
    ...document.querySelectorAll('section'),
  ].map(section => `${section.querySelector('[id$=-title]')!.textContent}:${[
    ...section.querySelectorAll('[data-mz-sort-key]'),
  ].map(card => card.querySelector('span')!.textContent).join(',')}`).join(' ')
}
function card(title: string) {
  return [
    ...document.querySelectorAll<HTMLElement>('[data-mz-sort-key]'),
  ].find(el => el.querySelector('span')?.textContent === title)!
}
function live() {
  return [
    ...document.querySelectorAll('[aria-live]'),
  ].map(el => el.textContent!.trim()).join('|')
}

async function key(target: HTMLElement, name: string): Promise<void> {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }))
  await settle()
}
function pointer(type: string, x: number, y: number, target: EventTarget = window): void {
  target.dispatchEvent(new PointerEvent(type, {
    clientX: x,
    clientY: y,
    button: 0,
    isPrimary: true,
    pointerId: 1,
    pointerType: 'mouse',
    bubbles: true,
    cancelable: true,
  }))
}

/** jsdom lays nothing out: columns are 250px wide, 300px apart; cards 60px tall. */
function layout(): void {
  const CARD = 60
  vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockImplementation(function (this: HTMLElement) {
    if (this.dataset.mzSortKey === undefined)
      return 0
    return [...this.parentElement!.children].indexOf(this) * CARD
  })
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(() => CARD)
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const section = this.closest('section')
    const index = section
      ? [
          ...document.querySelectorAll('section'),
        ].indexOf(section)
      : 0
    const left = index * 300
    const width = section ? 250 : 1000
    return {
      left,
      right: left + width,
      top: 0,
      bottom: 600,
      width,
      height: 600,
      x: left,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect
  })
}

beforeEach(() => {
  vi.restoreAllMocks()
})

describe('mKanban', () => {
  it('shows columns with their title, count and limit, and the default card', () => {
    control({ label: 'Sprint' })
    expect(document.querySelector('[role=group]')!.getAttribute('aria-label')).toBe('Sprint')
    expect(shown()).toBe('To do:Plan,Build,Review Doing:Test Done:')
    const [todo, doing] = [
      ...document.querySelectorAll('section'),
    ]
    // Three cards where two should be: the count says so.
    const count = todo!.querySelector('[data-over]:not(section)')!
    expect(count.textContent!.trim()).toBe('3 / 2')
    expect(todo!.hasAttribute('data-over')).toBe(true)
    expect(doing!.hasAttribute('data-over')).toBe(false)
    expect(doing!.textContent).toContain('1')
    // The column is named by its title, and so is its list.
    expect(document.getElementById(todo!.getAttribute('aria-labelledby')!)!.textContent).toBe('To do')
    // A card: title, description, tags and avatar.
    const plan = card('Plan')
    expect(plan.textContent).toContain('What and when')
    expect(plan.querySelectorAll('[data-mz-icon], span').length).toBeGreaterThan(0)
    expect(plan.textContent).toContain('Docs')
    expect(plan.textContent).toContain('Urgent')
    expect(plan.textContent).toContain('AL')
    // An empty column says so.
    expect(document.querySelectorAll('section')[2]!.textContent).toContain('No cards')
  })

  it('moves a card with the keyboard, within a column and between columns', async () => {
    const { model, moves } = control()
    await key(card('Plan'), ' ')
    expect(live()).toContain('Picked up Plan, at 1 of 3')
    await key(card('Plan'), 'ArrowDown')
    expect(live()).toContain('Plan is in To do, at 2 of 3')
    await key(card('Plan'), 'ArrowRight')
    expect(live()).toContain('Plan is in Doing, at 2 of 2')
    expect(shown()).toBe('To do:Build,Review Doing:Test,Plan Done:')
    expect(document.activeElement).toBe(card('Plan'))
    await key(card('Plan'), 'ArrowUp')
    await key(card('Plan'), 'ArrowRight')
    expect(live()).toContain('Plan is in Done, at 1 of 1')
    await key(card('Plan'), 'ArrowRight')
    await key(card('Plan'), ' ')
    expect(columns(model)).toBe('todo:Build,Review doing:Test done:Plan')
    expect(live()).toContain('Dropped Plan in Done, at 1 of 1')
    expect(moves).toEqual([
      {
        card: expect.objectContaining({ id: 1 }),
        from: { column: 'todo', index: 0 },
        to: { column: 'done', index: 0 },
      },
    ])
    expect(document.activeElement).toBe(card('Plan'))

    // Left goes back, and Escape takes a move back.
    await key(card('Test'), 'Enter')
    await key(card('Test'), 'ArrowLeft')
    expect(shown()).toBe('To do:Test,Build,Review Doing: Done:Plan')
    await key(card('Test'), 'Escape')
    expect(shown()).toBe('To do:Build,Review Doing:Test Done:Plan')
    expect(live()).toContain('Move cancelled')
    expect(moves).toHaveLength(1)
  })

  it('drags a card with the pointer into another column', async () => {
    layout()
    const { model, moves } = control()
    pointer('pointerdown', 20, 20, card('Build'))
    pointer('pointermove', 320, 20)
    await settle()
    const copy = document.querySelector<HTMLElement>('body > div [aria-hidden="true"]')!
    expect(copy.textContent).toContain('Build')
    expect(document.querySelector('[data-placeholder]')!.closest('section')!.textContent).toContain('Doing')
    // The placeholder is above Test now, so Test's middle is at 90: below it, after it.
    pointer('pointermove', 320, 100)
    await settle()
    pointer('pointerup', 320, 100)
    await settle()
    expect(columns(model)).toBe('todo:Plan,Review doing:Test,Build done:')
    expect(moves).toEqual([
      {
        card: expect.objectContaining({ id: 2 }),
        from: { column: 'todo', index: 1 },
        to: { column: 'doing', index: 1 },
      },
    ])
    // Into the empty column.
    pointer('pointerdown', 320, 20, card('Test'))
    pointer('pointermove', 620, 20)
    await settle()
    pointer('pointerup', 620, 20)
    await settle()
    expect(columns(model)).toBe('todo:Plan,Review doing:Build done:Test')
  })

  it('leaves locked cards, and sends card-click on a press but not after a drag', async () => {
    layout()
    const { model, clicks } = control({ cardClickable: true })
    // A locked card can not be picked up, but can still be pressed.
    await key(card('Review'), ' ')
    expect(document.querySelector('[data-lifted]')).toBeNull()
    expect(card('Review').hasAttribute('data-locked')).toBe(true)
    card('Review').click()
    // Enter presses a clickable card; Space picks it up.
    await key(card('Build'), 'Enter')
    expect(clicks).toEqual([
      ['Review', 'todo'],
      ['Build', 'todo'],
    ])
    pointer('pointerdown', 20, 70, card('Build'))
    pointer('pointermove', 320, 20)
    pointer('pointerup', 320, 20, card('Build'))
    card('Build').click()
    await settle()
    expect(clicks).toHaveLength(2)
    expect(columns(model)).toBe('todo:Plan,Review doing:Build,Test done:')
  })

  it('takes slots for the card, the column header and footer, and the empty column', () => {
    mount(MKanban, {
      props: {
        modelValue: board(),
      },
      slots: {
        'card': ({ card }: { card: KanbanCard }) => h('b', `#${card.title}`),
        'column-header': ({ column, count }: { column: KanbanColumn, count: number }) => h('i', `${column.title}=${count}`),
        'column-footer': () => h('button', 'Add'),
        'empty': () => 'Nothing here',
      },
      ...withBoard(),
    })
    expect(document.querySelectorAll('b')).toHaveLength(4)
    expect([
      ...document.querySelectorAll('i'),
    ].map(el => el.textContent)).toEqual(['To do=3', 'Doing=1', 'Done=0'])
    expect(document.querySelectorAll('section button')).toHaveLength(3)
    expect(document.body.textContent).toContain('Nothing here')
  })

  it('takes sizes, both themes, provider defaults and ui on every part, also per column and card', () => {
    for (const theme of ['material', 'normal'] as const) {
      for (const size of ['xs', 'sm', 'md', 'lg', 'xl'] as const) {
        const { wrapper } = control({ size }, { theme })
        expect(wrapper.find('section').classes().some(cls => /^w-\d+$/.test(cls))).toBe(true)
        wrapper.unmount()
      }
    }
    const model = board()
    model[0]!.ui = { column: 'own-column' }
    model[0]!.items[1]!.ui = { card: 'own-card' }
    mount(MKanban, {
      props: { modelValue: model },
      ...withBoard({
        defaults: {
          MKanban: {
            size: 'xl',
            ui: {
              root: 'z-root',
              column: 'z-column',
              header: 'z-header',
              swatch: 'z-swatch',
              title: 'z-title',
              count: 'z-count',
              cards: 'z-cards',
              card: 'z-card',
              cardTitle: 'z-card-title',
              cardDescription: 'z-desc',
              cardFooter: 'z-footer',
              cardTags: 'z-tags',
              tag: 'z-tag',
              tagLabel: 'z-tag-label',
              avatar: 'z-avatar',
              empty: 'z-empty',
            },
          },
        },
      }),
    })
    const one = (cls: string) => document.querySelectorAll(`.${cls}`).length
    expect(one('z-root')).toBe(1)
    expect(one('z-column')).toBe(3)
    expect(one('own-column')).toBe(1)
    expect(one('z-header')).toBe(3)
    expect(one('z-swatch')).toBe(1)
    expect(one('z-title')).toBe(3)
    expect(one('z-count')).toBe(3)
    expect(one('z-cards')).toBe(3)
    expect(one('z-card')).toBe(4)
    expect(one('own-card')).toBe(1)
    expect(one('z-card-title')).toBe(4)
    expect(one('z-desc')).toBe(1)
    expect(one('z-footer')).toBe(1)
    expect(one('z-tags')).toBe(1)
    expect(one('z-tag')).toBe(2)
    expect(one('z-tag-label')).toBeGreaterThan(0)
    expect(one('z-avatar')).toBe(1)
    expect(one('z-empty')).toBe(1)
    expect(document.querySelector('section')!.className).toContain('w-96')
  })

  it('renders on the server and hydrates without warnings', async () => {
    const component = {
      render: () => h(MKanban, {
        modelValue: board(),
        disableAnimation: true,
      }),
    }
    const server = createSSRApp(component)
    server.use(createMuz({ syncRoot: false }))
    const html = await renderToString(server)
    expect(html).toContain('data-mz-motion="none"')
    expect(html).toContain('Review')
    const root = document.createElement('div')
    root.innerHTML = html
    document.body.append(root)
    const app = createSSRApp(component)
    app.use(createMuz({ syncRoot: false }))
    const warnings: unknown[] = []
    app.config.warnHandler = message => warnings.push(message)
    app.mount(root)
    await settle()
    expect(warnings).toEqual([])
    app.unmount()
    root.remove()
  })
})
