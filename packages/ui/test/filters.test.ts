import type { FilterDefinition, FilterValues } from '../src/runtime'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { appliedFilters, filtersFromQuery, filtersToQuery, isFilterActive, MFilters } from '../src/runtime'
import { button, press, settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

const filters: FilterDefinition[] = [
  {
    key: 'status',
    label: 'Status',
    type: 'multiselect',
    options: [
      { value: 'paid', label: 'Paid', count: 4 },
      { value: 'open', label: 'Open', count: 3 },
      { value: 'overdue', label: 'Overdue', count: 0 },
      { value: 'void', label: 'Void' },
    ],
  },
  {
    key: 'region',
    label: 'Region',
    type: 'select',
    options: ['EU', 'US'],
    pinned: true,
  },
  {
    key: 'amount',
    label: 'Amount',
    type: 'numberrange',
    prefix: '$',
  },
  { key: 'issued', label: 'Issued', type: 'daterange' },
  { key: 'large', label: 'Large', type: 'boolean' },
  {
    key: 'sort',
    label: 'Sort',
    type: 'select',
    options: ['new', 'old'],
    default: 'new',
  },
]
const text = { locale: 'en', yesLabel: 'Yes' }

describe('filter values', () => {
  it('says each value as its tag does, shortening a long list', () => {
    const applied = appliedFilters(filters, {
      status: ['paid', 'open', 'void'],
      amount: { min: 10, max: null },
      large: true,
      sort: 'new',
    }, text)
    expect(applied.map(filter => [filter.label, filter.text])).toEqual([
      ['Status', 'Paid, Open +1'],
      ['Amount', '≥ $10'],
      ['Large', 'Yes'],
    ])
    expect(applied[0]!.fullText).toBe('Paid, Open, Void')
  })

  it('does not count a filter that is empty or at its default', () => {
    const sort = filters.find(filter => filter.key === 'sort')!
    expect(isFilterActive(sort, 'new')).toBe(false)
    expect(isFilterActive(sort, 'old')).toBe(true)
    expect(isFilterActive(filters[0]!, [])).toBe(false)
    expect(isFilterActive(filters[2]!, { min: null, max: null })).toBe(false)
  })

  it('goes into a query of the URL and back', () => {
    const values: FilterValues = {
      status: ['paid', 'open'],
      amount: { min: null, max: 50 },
      issued: ['2026-11-01', '2026-11-30'],
      large: true,
      sort: 'old',
    }
    const query = filtersToQuery(filters, values)
    expect(query).toEqual({
      status: ['paid', 'open'],
      amount: '..50',
      issued: '2026-11-01..2026-11-30',
      large: 'true',
      sort: 'old',
    })
    expect(filtersFromQuery(filters, query)).toEqual(values)
  })

  it('leaves out what does not fit, and gives defaults to what is missing', () => {
    expect(filtersFromQuery(filters, {
      region: 'Mars',
      status: ['paid', 'nope'],
      amount: 'x..y',
      issued: 'yesterday',
    })).toEqual({
      status: ['paid'],
      sort: 'new',
    })
  })
})

const popover = () => document.querySelector<HTMLElement>('[data-reka-popper-content-wrapper] > [role="dialog"]')
/** The box of an option, found by its text. */
function checkbox(label: string) {
  return [
    ...popover()!.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
  ]
    .find(box => box.parentElement!.textContent!.includes(label))!
}

async function openPanel(): Promise<void> {
  document.querySelector<HTMLElement>('[data-mz-filters-trigger]')!.click()
  await vi.waitFor(() => expect(popover()).not.toBeNull())
  await settle()
}

async function render(props: Record<string, unknown> = {}) {
  const wrapper = mount(MFilters, {
    props: { filters, disableAnimation: true, ...props } as any,
    ...withMuz(),
  })
  await settle()
  return wrapper
}

describe('mFilters', () => {
  it('has a tag for each filter that is set, and says how many on its button', async () => {
    const wrapper = await render({
      modelValue: {
        status: ['paid'],
        sort: 'new',
      },
    })
    const trigger = wrapper.get('[data-mz-filters-trigger]')
    expect(trigger.attributes('aria-label')).toBe('Filters, 1')
    expect(trigger.text()).toContain('1')
    const tags = wrapper.findAll('[data-mz-action]')
    // Status is set; Region is pinned and adds itself; Sort is at its default.
    expect(tags).toHaveLength(2)
    expect(tags[0]!.text()).toBe('Status: Paid')
    expect(tags[1]!.text()).toContain('Region')
    expect(tags[1]!.find('[data-mz-remove]').exists()).toBe(false)
    expect(wrapper.text()).toContain('Clear all')
  })

  it('removes a filter from its tag at once, and moves focus to the trigger after the last', async () => {
    const wrapper = await render({
      modelValue: {
        status: ['paid'],
      },
    })
    const remove = wrapper.get('[data-mz-remove]')
    ;(remove.element as HTMLElement).focus()
    await remove.trigger('click')
    await settle()
    expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([{}])
    await wrapper.setProps({ modelValue: {} })
    await settle()
    expect(document.activeElement?.hasAttribute('data-mz-filters-trigger')).toBe(true)
  })

  it('clears all back to the defaults', async () => {
    const wrapper = await render({
      modelValue: {
        status: ['paid'],
        sort: 'old',
        large: true,
      },
    })
    button('Clear all').click()
    await settle()
    expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([
      { sort: 'new' },
    ])
  })

  it('changes nothing until Apply, and forgets a choice that was not applied', async () => {
    const wrapper = await render({ modelValue: {} })
    await openPanel()
    checkbox('Paid').click()
    await settle()
    expect(checkbox('Paid').checked).toBe(true)
    expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    await press('Escape')
    expect(popover()).toBeNull()
    await openPanel()
    expect(checkbox('Paid').checked).toBe(false)
    checkbox('Paid').click()
    await settle()
    // A count of 0 cannot be chosen.
    expect(checkbox('Overdue').disabled).toBe(true)
    button('Apply').click()
    await settle()
    expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([
      {
        status: ['paid'],
      },
    ])
  })

  it('changes the values with every choice in instant mode', async () => {
    const wrapper = await render({ modelValue: {}, mode: 'instant' })
    await openPanel()
    expect(button('Apply')).toBeUndefined()
    checkbox('Open').click()
    await settle()
    expect(wrapper.emitted('update:modelValue')!.at(-1)).toEqual([
      {
        status: ['open'],
      },
    ])
  })

  it('opens one filter from its tag', async () => {
    await render({
      modelValue: {
        status: ['paid'],
      },
    })
    ;(document.querySelector('[data-mz-action]') as HTMLElement).click()
    await vi.waitFor(() => expect(popover()).not.toBeNull())
    await settle()
    expect(popover()!.textContent).toContain('Status')
    expect(popover()!.textContent).not.toContain('Amount')
  })

  it('tells a screen reader how many results there are', async () => {
    const wrapper = await render({ results: 0 })
    expect(wrapper.get('[role=status]').text()).toBe('No results')
    await wrapper.setProps({ results: 1280 })
    expect(wrapper.get('[role=status]').text()).toBe('1,280 results')
    await wrapper.setProps({
      resultsText: (n: number) => `${n} invoices`,
    })
    expect(wrapper.get('[role=status]').text()).toBe('1280 invoices')
  })
})
