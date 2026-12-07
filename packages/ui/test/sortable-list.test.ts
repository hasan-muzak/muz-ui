import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MSortableList } from '../src/runtime'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

/** With the real `TransitionGroup`, which Vue Test Utils stubs: the rows are in a `ul`. */
function withList(muz = {}) {
  const options = withMuz(muz)
  return {
    ...options,
    global: {
      ...options.global,
      stubs: { TransitionGroup: false },
    },
  }
}

interface Task { id: number, title: string, disabled?: boolean, ui?: Record<string, string> }
function tasks(): Task[] {
  return [
    { id: 1, title: 'Plan' },
    { id: 2, title: 'Build' },
    { id: 3, title: 'Test' },
    { id: 4, title: 'Ship' },
  ]
}

function control(props: Record<string, unknown> = {}, initial: Task[] = tasks(), muz = {}) {
  const model = ref<Task[]>(initial)
  const moves: unknown[] = []
  const wrapper = mount(() => h(MSortableList<Task>, {
    'disableAnimation': true,
    ...props,
    'modelValue': model.value,
    'onUpdate:modelValue': (value: Task[]) => {
      model.value = value
    },
    'onMove': (move: unknown) => moves.push(move),
  }), withList(muz))
  return { model, moves, wrapper }
}

const titles = (model: { value: Task[] }) => model.value.map(task => task.title).join(',')
function rows(root: ParentNode = document) {
  return [
    ...root.querySelectorAll<HTMLElement>('[data-mz-sort-key]'),
  ]
}
function handleOf(title: string) {
  return rows().find(row => row.textContent!.includes(title))!.closest<HTMLElement>('[data-mz-sort-handle]')
    ?? rows().find(row => row.textContent!.includes(title))!.querySelector<HTMLElement>('[data-mz-sort-handle]')!
}

async function key(target: HTMLElement, name: string): Promise<void> {
  target.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }))
  await settle()
}
function live(root: ParentNode = document) {
  return [
    ...root.querySelectorAll('[aria-live]'),
  ].map(el => el.textContent!.trim()).join('|')
}

/** jsdom lays nothing out: every row is 40px tall, list `a` is at x 0–200, list `b` at 300–500. */
function layout(): void {
  const ROW = 40
  vi.spyOn(HTMLElement.prototype, 'offsetTop', 'get').mockImplementation(function (this: HTMLElement) {
    if (this.dataset.mzSortKey === undefined)
      return 0
    return [...this.parentElement!.children].indexOf(this) * ROW
  })
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(() => ROW)
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function (this: Element) {
    const list = this.closest('[data-test]')?.getAttribute('data-test')
    const left = list === 'b'
      ? 300
      : 0
    return {
      left,
      right: left + 200,
      top: 0,
      bottom: 400,
      width: 200,
      height: 400,
      x: left,
      y: 0,
      toJSON: () => ({}),
    } as DOMRect
  })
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

beforeEach(() => {
  vi.restoreAllMocks()
})

describe('mSortableList', () => {
  it('renders a row per item, in a list, with the label when there is no slot', () => {
    control({ label: 'Tasks' })
    expect(document.querySelector('ul')!.getAttribute('aria-label')).toBe('Tasks')
    expect(rows().map(row => row.textContent!.trim())).toEqual(['Plan', 'Build', 'Test', 'Ship'])
    // The whole row is the handle: it takes the focus and says how to move it.
    const first = rows()[0]!
    expect(first.tabIndex).toBe(0)
    expect(document.getElementById(first.getAttribute('aria-describedby')!)!.textContent).toContain('Space')
  })

  it('moves a row with the keyboard, and says where it is', async () => {
    const { model, moves } = control()
    const build = handleOf('Build')
    build.focus()
    await key(build, ' ')
    expect(live()).toContain('Picked up Build, at 2 of 4')
    expect(rows().find(row => row.textContent!.includes('Build'))!.hasAttribute('data-lifted')).toBe(true)
    await key(handleOf('Build'), 'ArrowDown')
    expect(live()).toContain('Build is at 3 of 4')
    // The row moves on the page, and keeps the focus, before the drop changes the data.
    expect(rows().map(row => row.textContent!.trim())).toEqual(['Plan', 'Test', 'Build', 'Ship'])
    expect(document.activeElement).toBe(handleOf('Build'))
    expect(titles(model)).toBe('Plan,Build,Test,Ship')
    await key(handleOf('Build'), 'ArrowDown')
    await key(handleOf('Build'), 'ArrowDown')
    expect(live()).toContain('Build is at 4 of 4')
    await key(handleOf('Build'), ' ')
    expect(titles(model)).toBe('Plan,Test,Ship,Build')
    expect(live()).toContain('Dropped Build at 4 of 4')
    expect(moves).toEqual([
      {
        item: { id: 2, title: 'Build' },
        from: { list: undefined, index: 1 },
        to: { list: undefined, index: 3 },
      },
    ])
    expect(document.activeElement).toBe(handleOf('Build'))
  })

  it('takes a move back with Escape', async () => {
    const { model, moves } = control()
    const plan = handleOf('Plan')
    await key(plan, 'Enter')
    await key(handleOf('Plan'), 'ArrowDown')
    await key(handleOf('Plan'), 'Escape')
    expect(titles(model)).toBe('Plan,Build,Test,Ship')
    expect(rows().map(row => row.textContent!.trim())).toEqual(['Plan', 'Build', 'Test', 'Ship'])
    expect(live()).toContain('Move cancelled')
    expect(moves).toEqual([])
  })

  it('drags a row with the pointer, with a lifted copy and a placeholder', async () => {
    layout()
    const { model, moves, wrapper } = control({ 'data-test': 'a' })
    const plan = rows()[0]!
    pointer('pointerdown', 20, 20, plan)
    pointer('pointermove', 20, 60)
    await settle()
    // Under the pointer: a copy of the row, out of the list, hidden from screen readers.
    const copy = document.querySelector<HTMLElement>('body > div [aria-hidden="true"]')!
    expect(copy.textContent!.trim()).toBe('Plan')
    expect(copy.style.transform).toBe('translate(0px, 40px)')
    expect(wrapper.find('[data-dragging]').exists()).toBe(true)
    // 100px down: past the middle of Build (20+40) and Test (20+80).
    pointer('pointermove', 20, 110)
    await settle()
    const placeholder = rows(wrapper.element).find(row => row.hasAttribute('data-placeholder'))!
    expect(placeholder.textContent!.trim()).toBe('Plan')
    expect(rows(wrapper.element).map(row => row.textContent!.trim())).toEqual(['Build', 'Test', 'Plan', 'Ship'])
    pointer('pointerup', 20, 110)
    await settle()
    expect(titles(model)).toBe('Build,Test,Plan,Ship')
    expect(moves).toHaveLength(1)
    expect(document.querySelector('body > div [aria-hidden="true"]')).toBeNull()
  })

  it('does not drag on a press that does not move, and Escape stops a drag', async () => {
    layout()
    const { model } = control({ 'data-test': 'a' })
    pointer('pointerdown', 20, 20, rows()[0]!)
    pointer('pointermove', 21, 21)
    pointer('pointerup', 21, 21)
    await settle()
    expect(document.querySelector('[data-placeholder]')).toBeNull()

    pointer('pointerdown', 20, 20, rows()[0]!)
    pointer('pointermove', 20, 110)
    await settle()
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await settle()
    expect(document.querySelector('[data-placeholder]')).toBeNull()
    pointer('pointerup', 20, 110)
    await settle()
    expect(titles(model)).toBe('Plan,Build,Test,Ship')
  })

  it('moves rows between the lists of a group', async () => {
    layout()
    const a = ref<Task[]>(tasks().slice(0, 2))
    const b = ref<Task[]>(tasks().slice(2))
    const moves: unknown[] = []
    mount(() => h('div', [
      h(MSortableList<Task>, {
        'data-test': 'a',
        'group': 'g',
        'name': 'todo',
        'label': 'To do',
        'disableAnimation': true,
        'modelValue': a.value,
        'onUpdate:modelValue': (v: Task[]) => (a.value = v),
        'onMove': (m: unknown) => moves.push(['a', m]),
      }),
      h(MSortableList<Task>, {
        'data-test': 'b',
        'group': 'g',
        'name': 'done',
        'label': 'Done',
        'disableAnimation': true,
        'modelValue': b.value,
        'onUpdate:modelValue': (v: Task[]) => (b.value = v),
        'onMove': (m: unknown) => moves.push(['b', m]),
      }),
    ]), withList())
    await settle()
    // With the pointer: Plan into the second list, between Test and Ship.
    pointer('pointerdown', 20, 20, rows()[0]!)
    pointer('pointermove', 320, 50)
    await settle()
    pointer('pointerup', 320, 50)
    await settle()
    expect(a.value.map(t => t.title)).toEqual(['Build'])
    expect(b.value.map(t => t.title)).toEqual(['Test', 'Plan', 'Ship'])
    const move = {
      item: { id: 1, title: 'Plan' },
      from: { list: 'todo', index: 0 },
      to: { list: 'done', index: 1 },
    }
    expect(moves).toEqual([
      ['a', move],
      ['b', move],
    ])

    // With the keyboard: Build to the right, into the second list, and read out there.
    const build = handleOf('Build')
    await key(build, ' ')
    await key(handleOf('Build'), 'ArrowRight')
    expect(live()).toContain('Build is in Done, at 1 of 4')
    await key(handleOf('Build'), ' ')
    expect(a.value).toEqual([])
    expect(b.value.map(t => t.title)).toEqual(['Build', 'Test', 'Plan', 'Ship'])
    // An empty list says so, to keep room to drop in.
    expect(document.querySelector('[data-test="a"] ul')!.hasAttribute('data-empty')).toBe(true)
  })

  it('leaves locked rows where they are, and the controls inside a row work', async () => {
    const clicked = vi.fn()
    const { model } = control({ handle: true }, [
      { id: 1, title: 'Plan', disabled: true },
      { id: 2, title: 'Build' },
    ])
    const handles = [
      ...document.querySelectorAll<HTMLButtonElement>('button[data-mz-sort-handle]'),
    ]
    expect(handles.map(handle => handle.getAttribute('aria-label'))).toEqual(['Move Plan', 'Move Build'])
    expect(handles[0]!.disabled).toBe(true)
    expect(rows()[0]!.hasAttribute('data-locked')).toBe(true)
    // With a handle the row is not a tab stop of its own.
    expect(rows()[1]!.hasAttribute('tabindex')).toBe(false)
    await key(handles[1]!, ' ')
    await key(handleOf('Build'), 'ArrowUp')
    await key(handleOf('Build'), ' ')
    expect(titles(model)).toBe('Build,Plan')

    // A button inside a whole-row handle is pressed, not dragged.
    layout()
    mount(() => h(MSortableList<Task>, {
      'data-test': 'a',
      'modelValue': tasks(),
    }, {
      item: ({ item }: { item: Task }) => h('button', { onClick: clicked }, item.title),
    }), withList())
    const inner = document.querySelectorAll<HTMLButtonElement>('[data-test="a"] button')[0]!
    pointer('pointerdown', 20, 20, inner)
    pointer('pointermove', 20, 110)
    await settle()
    expect(document.querySelector('[data-test="a"] [data-placeholder]')).toBeNull()
    pointer('pointerup', 20, 110)
  })

  it('takes sizes, provider defaults and both themes, and ui on every part', () => {
    for (const theme of ['material', 'normal'] as const) {
      for (const size of ['xs', 'sm', 'md', 'lg', 'xl'] as const) {
        const { wrapper } = control({ size, handle: true }, tasks(), { theme })
        const row = wrapper.find('li')
        expect(row.classes().some(cls => cls.startsWith('min-h-'))).toBe(true)
        wrapper.unmount()
      }
    }
    const { wrapper } = control({}, [
      {
        id: 1,
        title: 'Plan',
        ui: { item: 'own-item' },
      },
      { id: 2, title: 'Build' },
    ], {
      defaults: {
        MSortableList: {
          handle: true,
          size: 'xl',
          ui: {
            item: 'z-item',
            handle: 'z-handle',
            handleIcon: 'z-glyph',
            content: 'z-content',
            items: 'z-items',
            root: 'z-root',
          },
        },
      },
    })
    expect(wrapper.find('.z-root').exists()).toBe(true)
    expect(wrapper.find('ul').classes()).toContain('z-items')
    expect(wrapper.findAll('li.z-item')).toHaveLength(2)
    expect(wrapper.find('li').classes()).toContain('own-item')
    expect(wrapper.findAll('button.z-handle')).toHaveLength(2)
    expect(wrapper.findAll('.z-glyph[data-mz-icon]')).toHaveLength(2)
    expect(wrapper.findAll('.z-content')).toHaveLength(2)
    expect(wrapper.find('li').classes()).toContain('min-h-14')
  })

  it('renders on the server and hydrates without warnings', async () => {
    const component = {
      render: () => h(MSortableList, {
        modelValue: tasks(),
        handle: true,
        disableAnimation: true,
      }),
    }
    const server = createSSRApp(component)
    server.use(createMuz({ syncRoot: false }))
    const html = await renderToString(server)
    expect(html).toContain('data-mz-motion="none"')
    expect(html).toContain('Ship')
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
