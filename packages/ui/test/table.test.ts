import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { cellValue, compareValues, MTable, sortRows } from '../src/runtime'
import { moveColumn, nextSort, orderColumns } from '../src/runtime/utils/table'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const rows = [
  {
    id: 1,
    name: 'Ada',
    team: { name: 'Core' },
    requests: 1200,
    joined: null,
  },
  {
    id: 2,
    name: 'mira',
    team: { name: 'Web' },
    requests: 30,
    joined: '2025-01-01',
  },
  {
    id: 3,
    name: 'Can',
    team: { name: 'Core' },
    requests: null,
    joined: '2024-05-01',
  },
  {
    id: 4,
    name: 'Item 10',
    team: { name: 'Ops' },
    requests: 30,
    joined: '2024-01-01',
  },
  {
    id: 5,
    name: 'Item 2',
    team: { name: 'Ops' },
    requests: 7,
    joined: '2023-01-01',
  },
]
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'team', label: 'Team', field: 'team.name' },
  { key: 'requests', label: 'Requests' },
]

describe('values of a table', () => {
  it('are read from fields, paths and functions', () => {
    expect(cellValue(rows[0]!, { key: 'team', field: 'team.name' })).toBe('Core')
    expect(cellValue(rows[0]!, {
      key: 'x',
      field: row => (row.requests ?? 0) * 2,
    })).toBe(2400)
    expect(cellValue({ 'a.b': 1 }, { key: 'a.b' })).toBe(1)
    expect(cellValue(rows[0]!, { key: 'missing.deep' })).toBeUndefined()
  })
  it('are in the order of the language, the empty ones last', () => {
    const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' })
    expect(compareValues('Item 2', 'Item 10', collator)).toBeLessThan(0)
    expect(compareValues('ada', 'Ada', collator)).toBe(0)
    expect(compareValues(null, 1, collator)).toBeGreaterThan(0)
    expect(compareValues(new Date(1), new Date(2), collator)).toBeLessThan(0)
  })
  it('are sorted by several columns, and the empty ones stay last when sorted down', () => {
    const names = (sorted: typeof rows) => sorted.map(row => row.name)
    expect(names(sortRows(rows, [
      { key: 'requests', direction: 'desc' },
    ], columns, 'en'))).toEqual([
      'Ada',
      'mira',
      'Item 10',
      'Item 2',
      'Can',
    ])
    expect(names(sortRows(rows, [
      { key: 'team', direction: 'asc' },
      { key: 'name', direction: 'desc' },
    ], columns, 'en'))).toEqual([
      'Can',
      'Ada',
      'Item 10',
      'Item 2',
      'mira',
    ])
    // Equal rows keep their order.
    expect(names(sortRows(rows, [
      { key: 'requests', direction: 'asc' },
    ], columns, 'en')).slice(1, 3)).toEqual(['mira', 'Item 10'])
    expect(sortRows(rows, [], columns, 'en')).toBe(rows)
  })
  it('go up, down and unsorted with clicks', () => {
    expect(nextSort([], 'a')).toEqual([
      { key: 'a', direction: 'asc' },
    ])
    expect(nextSort([
      { key: 'a', direction: 'asc' },
    ], 'a')).toEqual([
      { key: 'a', direction: 'desc' },
    ])
    expect(nextSort([
      { key: 'a', direction: 'desc' },
    ], 'a')).toEqual([])
    expect(nextSort([
      { key: 'a', direction: 'desc' },
    ], 'a', { must: true })).toEqual([
      { key: 'a', direction: 'asc' },
    ])
    expect(nextSort([
      { key: 'a', direction: 'asc' },
    ], 'b', { multi: true })).toEqual([
      { key: 'a', direction: 'asc' },
      { key: 'b', direction: 'asc' },
    ])
    expect(nextSort([
      { key: 'a', direction: 'asc' },
      { key: 'b', direction: 'asc' },
    ], 'a', { multi: true })).toEqual([
      { key: 'a', direction: 'desc' },
      { key: 'b', direction: 'asc' },
    ])
  })
  it('keep the order someone gave the columns', () => {
    const list = [
      { key: 'a' },
      { key: 'b' },
      { key: 'c' },
    ]
    expect(orderColumns(list, ['c', 'a']).map(column => column.key)).toEqual(['c', 'b', 'a'])
    expect(moveColumn(['a', 'b', 'c'], 'a', 2)).toEqual(['b', 'c', 'a'])
  })
})

describe('mTable', () => {
  const create = (props: Record<string, unknown> = {}, slots = {}, attrs = {}) => mount(MTable as any, {
    props: {
      rows,
      columns,
      label: 'People',
      disableAnimation: true,
      ...props,
    },
    attrs,
    slots,
    ...withMuz(),
  })
  type Wrapper = ReturnType<typeof create>
  const body = (wrapper: Wrapper) => wrapper.findAll('tbody tr[data-mz-row]')
  const column = (wrapper: Wrapper, index: number) => body(wrapper).map(row => row.findAll('td')[index]!.find('div').text())
  const header = (wrapper: Wrapper, name: string) => wrapper.findAll('th').find(th => th.text().includes(name))!

  it('writes values in the language, and numbers at the end', () => {
    const wrapper = create()
    expect(column(wrapper, 0)).toEqual([
      'Ada',
      'mira',
      'Can',
      'Item 10',
      'Item 2',
    ])
    expect(column(wrapper, 1)[1]).toBe('Web')
    expect(column(wrapper, 2)).toEqual(['1,200', '30', '-', '30', '7'])
    expect(body(wrapper)[0]!.findAll('td')[2]!.classes()).toContain('text-end')
    expect(wrapper.get('table').attributes('aria-label')).toBe('People')
  })
  it('sorts by a header and says so', async () => {
    const wrapper = create({ sortable: true })
    await header(wrapper, 'Name').get('button').trigger('click')
    expect(wrapper.emitted('update:sort')).toEqual([
      [
        [
          { key: 'name', direction: 'asc' },
        ],
      ],
    ])
    expect(column(wrapper, 0)).toEqual([
      'Ada',
      'Can',
      'Item 2',
      'Item 10',
      'mira',
    ])
    expect(header(wrapper, 'Name').attributes('aria-sort')).toBe('ascending')
    // A column can say no.
    expect(create({
      sortable: true,
      columns: [
        { key: 'name', label: 'Name', sortable: false },
      ],
    }).find('th button').exists()).toBe(false)
  })
  it('shows a page, and the first one after another sort', async () => {
    const wrapper = create({ pageSize: 2, page: 2, sortable: true })
    expect(column(wrapper, 0)).toEqual(['Can', 'Item 10'])
    expect(wrapper.text()).toContain('3-4 of 5')
    await header(wrapper, 'Name').get('button').trigger('click')
    expect(wrapper.emitted('update:page')).toEqual([
      [1],
    ])
  })
  it('goes back to the last page when rows are gone', async () => {
    const wrapper = create({ pageSize: 2, page: 3 })
    await wrapper.setProps({
      rows: rows.slice(0, 3),
    })
    expect(wrapper.emitted('update:page')).toEqual([
      [2],
    ])
  })
  it('leaves sorting and pages to a server', async () => {
    const wrapper = create({
      server: true,
      total: 120,
      pageSize: 5,
      page: 3,
      sort: [
        { key: 'name', direction: 'desc' },
      ],
    })
    expect(column(wrapper, 0)).toEqual([
      'Ada',
      'mira',
      'Can',
      'Item 10',
      'Item 2',
    ])
    expect(wrapper.text()).toContain('11-15 of 120')
  })

  it('waits for a server before it sorts or pages again', async () => {
    const wrapper = create({
      server: true,
      total: 120,
      pageSize: 5,
      loading: true,
      sortable: true,
    })
    await header(wrapper, 'Name').get('button').trigger('click')
    await wrapper.get('button[aria-label="Next page"]').trigger('click')
    expect(wrapper.emitted('update:sort')).toBeUndefined()
    expect(wrapper.emitted('update:page')).toBeUndefined()
    expect(header(wrapper, 'Name').get('button').attributes('aria-disabled')).toBe('true')
    await wrapper.setProps({ loading: false })
    await wrapper.get('button[aria-label="Next page"]').trigger('click')
    expect(wrapper.emitted('update:page')).toEqual([
      [2],
    ])
    // Unless it is asked not to.
    const free = create({
      server: true,
      total: 120,
      pageSize: 5,
      loading: true,
      sortable: true,
      lockWhileLoading: false,
    })
    await header(free, 'Name').get('button').trigger('click')
    expect(free.emitted('update:sort')).toHaveLength(1)
  })
  it('selects rows, all of the page, or one', async () => {
    const wrapper = create({
      selectable: true,
      selected: [2],
      rowSelectable: (row: any) => row.id !== 5,
    })
    const boxes = () => wrapper.findAll('input[type=checkbox]')
    expect((boxes()[0]!.element as HTMLInputElement).indeterminate).toBe(true)
    await boxes()[1]!.setValue(true)
    expect(wrapper.emitted('update:selected')!.at(-1)).toEqual([
      [2, 1],
    ])
    await wrapper.setProps({
      selected: [2, 1],
    })
    await boxes()[0]!.setValue(true)
    expect(wrapper.emitted('update:selected')!.at(-1)).toEqual([
      [2, 1, 3, 4],
    ])
    expect(boxes()[5]!.attributes()).toHaveProperty('disabled')

    const single = create({
      selectable: 'single',
      selected: [2],
    })
    expect(single.findAll('thead input')).toHaveLength(0)
    await single.findAll('input[type=checkbox]')[0]!.setValue(true)
    expect(single.emitted('update:selected')).toEqual([
      [
        [1],
      ],
    ])
  })
  it('tells a click on a row, but not one on a button in it', async () => {
    const wrapper = create({}, {
      'cell-name': ({ value }: { value: string }) => h('button', { type: 'button' }, value),
    }, {
      onRowClick: () => {},
    })
    await body(wrapper)[1]!.find('td:nth-child(2)').trigger('click')
    await body(wrapper)[0]!.get('button').trigger('click')
    expect(wrapper.emitted('rowClick')!.map(([row]) => (row as any).id)).toEqual([2])
    expect(body(wrapper)[0]!.attributes('tabindex')).toBe('0')
    expect(body(wrapper)[1]!.attributes('tabindex')).toBe('-1')
    await body(wrapper)[2]!.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('rowClick')).toHaveLength(2)
    // Rows that do nothing are not in the order of Tab.
    expect(body(create())[0]!.attributes('tabindex')).toBeUndefined()
  })
  it('selects a row by clicking it or with Space when it has no other click', async () => {
    const wrapper = create({ selectable: true })
    await body(wrapper)[1]!.find('td:nth-child(2)').trigger('click')
    await body(wrapper)[2]!.trigger('keydown', { key: ' ' })
    expect(wrapper.emitted('update:selected')).toEqual([
      [
        [2],
      ],
      [
        [2, 3],
      ],
    ])
  })
  it('expands rows with a button or the arrows', async () => {
    const wrapper = create({
      expanded: [1],
      rowExpandable: (row: any) => row.id !== 4,
    }, {
      expanded: ({ row }: { row: any }) => `More about ${row.name}`,
    })
    expect(wrapper.text()).toContain('More about Ada')
    expect(wrapper.text()).not.toContain('More about mira')
    const buttons = wrapper.findAll('button[aria-label="Expand row"]')
    expect(buttons).toHaveLength(4)
    expect(buttons[0]!.attributes('aria-expanded')).toBe('true')
    await buttons[1]!.trigger('click')
    expect(wrapper.emitted('update:expanded')!.at(-1)).toEqual([
      [1, 2],
    ])
    await body(wrapper)[0]!.trigger('keydown', { key: 'ArrowLeft' })
    expect(wrapper.emitted('update:expanded')!.at(-1)).toEqual([
      [2],
    ])
  })

  it('keeps fixed columns at their side, the controls with them', () => {
    const wrapper = create({
      selectable: true,
      columns: [
        { key: 'requests', label: 'Requests' },
        {
          key: 'name',
          label: 'Name',
          fixed: 'start',
          width: 120,
        },
        {
          key: 'team',
          label: 'Team',
          field: 'team.name',
          fixed: 'end',
        },
      ],
    })
    const cells = body(wrapper)[0]!.findAll('td')
    // The fixed column comes first, after the checkbox.
    expect(cells.map(cell => cell.find('div').exists()
      ? cell.find('div').text()
      : '')).toEqual(['', 'Ada', '1,200', 'Core'])
    expect(cells[0]!.attributes('style')).toContain('inset-inline-start: 0px')
    expect(cells[1]!.attributes('style')).toContain('inset-inline-start: calc(calc(var(--mz-table-control) + var(--mz-table-inset)))')
    expect(cells[1]!.classes()).toContain('sticky')
    expect(cells[3]!.attributes('style')).toContain('inset-inline-end: 0px')
    expect(cells[2]!.classes()).not.toContain('sticky')
  })
  it('moves a column with the keys, among those on its side', async () => {
    const wrapper = create({ reorderable: true })
    await wrapper.get('button[aria-label="Move Name"]').trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:order')).toEqual([
      [
        ['team', 'name', 'requests'],
      ],
    ])
    expect(wrapper.text()).toContain('Name: 2 / 3')
  })
  it('changes a width with the keys', async () => {
    const wrapper = create({
      resizable: true,
      widths: { name: 100 },
    })
    const edge = wrapper.get('[role=separator][aria-label="Resize Name"]')
    expect(edge.attributes('aria-valuenow')).toBe('100')
    await edge.trigger('keydown', { key: 'ArrowRight' })
    await edge.trigger('keydown', { key: 'ArrowLeft', shiftKey: true })
    expect(wrapper.emitted('update:widths')).toEqual([
      [
        { name: 116 },
      ],
      [
        { name: 52 },
      ],
    ])
  })

  it('has skeletons while the first rows load, and says when there are none', () => {
    const loading = create({ rows: null, loading: true, pageSize: 3 })
    expect(loading.findAll('tbody')).toHaveLength(3)
    expect(loading.get('table').attributes('aria-busy')).toBe('true')
    expect(loading.find('[role=progressbar]').exists()).toBe(true)
    expect(loading.text()).not.toContain('of 0')
    expect(create({ rows: [] }).text()).toContain('No data')
    expect(create({ rows: [] }, {
      empty: () => 'Nobody yet',
    }).text()).toContain('Nobody yet')
  })
  it('says why there are no rows, with what can be done about it', () => {
    const wrapper = create({
      rows: [],
      emptyText: 'No members yet',
      emptyDescription: 'People you invite show up here.',
    }, {
      'empty-actions': () => h('button', 'Invite people'),
    })
    const cell = wrapper.get('td')
    expect(cell.get('p').text()).toBe('No members yet')
    expect(cell.text()).toContain('People you invite show up here.')
    expect(cell.get('button').text()).toBe('Invite people')
  })
  it('puts a skeleton where its column\'s text would be', () => {
    const wrapper = create({
      rows: null,
      loading: true,
      pageSize: 1,
      columns: [
        { key: 'name', label: 'Name' },
        { key: 'requests', label: 'Requests', align: 'end' },
      ],
    })
    const cells = wrapper.get('tbody tr').findAll('td')
    expect(cells[0]!.find('.ms-auto').exists()).toBe(false)
    expect(cells[1]!.find('.ms-auto').exists()).toBe(true)
  })
  it('takes markup for headers and cells', () => {
    const wrapper = create({}, {
      'header-name': ({ column: entry }: { column: { label: string } }) => `${entry.label}!`,
      'cell-requests': ({ value, row }: { value: number, row: any }) => `${row.name}: ${value ?? 'none'}`,
    })
    expect(header(wrapper, 'Name!').exists()).toBe(true)
    expect(column(wrapper, 2)[2]).toBe('Can: none')
  })
  it('is a card below its width, so the server sends what fits', () => {
    expect(create().classes()).toContain('@container/mz-table')
    expect(create().attributes('data-mz-stack')).toBe('lg')
    expect(create({ stack: false }).attributes('data-mz-stack')).toBeUndefined()
    expect(create({ stack: false }).classes()).not.toContain('@container/mz-table')
  })
})

describe('toolbar of mTable', () => {
  const mountTable = (props: Record<string, unknown> = {}, slots: Record<string, unknown> = {}) => mount(MTable, {
    props: {
      rows,
      columns,
      label: 'People',
      ...props,
    } as any,
    slots: slots as any,
    ...withMuz(),
  })

  it('searches the text of the columns that are shown, and starts again on the first page', async () => {
    const wrapper = mountTable({ searchable: true, pageSize: 2, page: 2 })
    expect(wrapper.get('input[type="search"]').attributes('aria-label')).toBe('Search')
    expect(wrapper.text()).toContain('5 results')
    await wrapper.get('input[type="search"]').setValue('core')
    expect(wrapper.emitted('update:search')!.at(-1)).toEqual(['core'])
    expect(wrapper.emitted('update:page')!.at(-1)).toEqual([1])
    await wrapper.setProps({ search: 'core', page: 1 } as any)
    expect(wrapper.text()).toContain('2 results')
    expect(wrapper.findAll('tbody tr')).toHaveLength(2)
    // A column that is not searched, and one that is hidden, are not looked in.
    await wrapper.setProps({ search: '1200' } as any)
    expect(wrapper.findAll('tbody tr')).toHaveLength(1)
    await wrapper.setProps({
      columns: [
        ...columns.slice(0, 2),
        { key: 'requests', label: 'Requests', searchable: false },
      ],
    } as any)
    expect(wrapper.text()).toContain('0 results')
    // The server looks for itself.
    await wrapper.setProps({ server: true } as any)
    expect(wrapper.findAll('tbody tr').length).toBeGreaterThan(1)
  })

  it('hides columns, but not one that must stay', async () => {
    const wrapper = mountTable({
      hiddenColumns: ['team'],
    })
    expect(wrapper.findAll('thead th').map(th => th.text())).toEqual(['Name', 'Requests'])
    await wrapper.setProps({
      hiddenColumns: undefined,
      columns: [
        { key: 'name', label: 'Name', hideable: false },
        { key: 'team', label: 'Team', hidden: true },
      ],
    } as any)
    expect(wrapper.findAll('thead th').map(th => th.text())).toEqual(['Name'])
  })

  it('is the bar of the selected rows while some are, and selects those of other pages', async () => {
    const wrapper = mountTable({ selectable: true, pageSize: 2, selected: [] }, {
      'toolbar-actions': () => h('button', 'New'),
      'bulk-actions': ({ count, clear }: { count: number, clear: () => void }) => h('button', { onClick: clear }, `Delete ${count}`),
    })
    expect(wrapper.text()).toContain('New')
    await wrapper.setProps({
      selected: [1],
    } as any)
    expect(wrapper.text()).not.toContain('New')
    expect(wrapper.text()).toContain('1 selected')
    expect(wrapper.text()).toContain('Delete 1')
    expect(wrapper.text()).not.toContain('Select all')
    // The page is selected: the rest can be.
    await wrapper.setProps({
      selected: [1, 2],
    } as any)
    const every = wrapper.findAll('button').find(button => button.text() === 'Select all 5')!
    await every.trigger('click')
    expect(wrapper.emitted('update:selected')!.at(-1)).toEqual([
      [1, 2, 3, 4, 5],
    ])
    await wrapper.setProps({
      selected: [1, 2, 3, 4, 5],
    } as any)
    expect(wrapper.text()).toContain('All 5 selected')
    await wrapper.findAll('button').find(button => button.text() === 'Clear selection')!.trigger('click')
    expect(wrapper.emitted('update:selected')!.at(-1)).toEqual([[]])
  })

  it('selects every row of a server with a flag, since it has no keys of them', async () => {
    const wrapper = mountTable({
      selectable: true,
      server: true,
      total: 1280,
      pageSize: 2,
      rows: rows.slice(0, 2),
      selected: [1, 2],
    }, {
      'bulk-actions': ({ all }: { all: boolean }) => h('span', all ? 'every row' : 'some rows'),
    })
    await wrapper.findAll('button').find(button => button.text() === 'Select all 1,280')!.trigger('click')
    expect(wrapper.emitted('update:allSelected')!.at(-1)).toEqual([true])
    await wrapper.setProps({ allSelected: true } as any)
    expect(wrapper.text()).toContain('All 1,280 selected')
    expect(wrapper.text()).toContain('every row')
    // One row less is not all of them.
    await wrapper.setProps({
      selected: [1],
    } as any)
    expect(wrapper.emitted('update:allSelected')!.at(-1)).toEqual([false])
  })
})
