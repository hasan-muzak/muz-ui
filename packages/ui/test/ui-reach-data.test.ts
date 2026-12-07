import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MCalendar, MClock, MCohortTable, MDescriptionList, MEmptyState, MFileIcon, MFileUpload, MFilters, MLogViewer, MTable } from '../src/runtime'
import FilterEditor from '../src/runtime/components/filters/FilterEditor.vue'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)
afterEach(() => {
  document.body.innerHTML = ''
})

/** Every element that carries `cls`. */
function all(root: Element, cls: string): Element[] {
  return [
    ...root.querySelectorAll(`.${cls}`),
  ]
}

/** The one element that carries `cls`, also the root itself. */
function only(root: Element, cls: string): Element {
  const found = root.classList.contains(cls)
    ? [
        root,
        ...all(root, cls),
      ]
    : all(root, cls)
  expect(found).toHaveLength(1)
  return found[0]!
}

describe('ui reaches the parts of the components inside the data components', () => {
  it('calendar: the month buttons and the footer of confirm', () => {
    const wrapper = mount(MCalendar, {
      props: {
        modelValue: '2026-12-09',
        confirm: true,
        disableAnimation: true,
        ui: {
          nav: 'z-nav',
          navIcon: 'z-nav-icon',
          confirm: 'z-confirm',
          confirmSummary: 'z-summary',
          confirmApply: 'z-apply',
          confirmApplyLabel: 'z-apply-label',
          confirmCancel: 'z-cancel',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    // The two buttons to the months before and after, and their icons in them.
    const nav = all(el, 'z-nav')
    expect(nav).toHaveLength(2)
    expect(nav.every(button => button.tagName === 'BUTTON')).toBe(true)
    const icons = all(el, 'z-nav-icon')
    expect(icons).toHaveLength(2)
    expect(icons.every(icon => icon.closest('.z-nav') && icon.hasAttribute('data-mz-icon'))).toBe(true)
    // The footer, its summary, and Apply apart from Cancel.
    expect(only(el, 'z-confirm').contains(only(el, 'z-summary'))).toBe(true)
    const apply = only(el, 'z-apply')
    expect(apply.tagName).toBe('BUTTON')
    expect(apply.classList.contains('z-cancel')).toBe(false)
    expect(apply.contains(only(el, 'z-apply-label'))).toBe(true)
    expect(only(el, 'z-cancel').tagName).toBe('BUTTON')
  })

  it('clock: the digits of the dial', () => {
    const wrapper = mount(MClock, {
      props: {
        modelValue: '15:30',
        variant: 'dial',
        ui: { digits: 'z-digits' },
      },
      ...withMuz(),
    })
    expect(only(wrapper.element, 'z-digits').getAttribute('dir')).toBe('ltr')
  })

  it('cohort table: the bar while it loads, and its own parts', () => {
    const wrapper = mount(MCohortTable, {
      props: {
        rows: [
          {
            label: 'Week 1',
            size: 1_000,
            values: [1_000, 400],
          },
        ],
        periods: ['Day 0', 'Day 1'],
        label: 'Retention',
        loading: true,
        disableAnimation: true,
        ui: {
          frame: 'z-frame',
          progress: 'z-progress',
          progressTrack: 'z-track',
          head: 'z-head',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    const progress = only(el, 'z-progress')
    // The track is the bar's, not the cohort table's own.
    const track = only(el, 'z-track')
    expect(track.getAttribute('role')).toBe('progressbar')
    expect(progress.contains(track)).toBe(true)
    expect(only(el, 'z-frame').contains(progress)).toBe(true)
    expect(only(el, 'z-head').tagName).toBe('THEAD')
  })

  it('cohort table: the skeletons of the first load', () => {
    const wrapper = mount(MCohortTable, {
      props: {
        rows: [],
        periods: ['Day 0', 'Day 1'],
        label: 'Retention',
        loading: true,
        placeholderRows: 2,
        disableAnimation: true,
        ui: { skeleton: 'z-skeleton', skeletonBar: 'z-skeleton-bar' },
      },
      ...withMuz(),
    })
    const skeletons = all(wrapper.element, 'z-skeleton')
    expect(skeletons.length).toBeGreaterThan(0)
    expect(all(wrapper.element, 'z-skeleton-bar')).toHaveLength(skeletons.length)
    expect(skeletons.every(skeleton => skeleton.querySelector('.z-skeleton-bar'))).toBe(true)
  })

  it('description list: the copy button and the skeletons', () => {
    const items = [
      { label: 'ID', value: 'in_1', copy: true },
      { label: 'Name', value: 'Ada' },
    ]
    const wrapper = mount(MDescriptionList, {
      props: {
        items,
        ui: { copy: 'z-copy', copyButton: 'z-copy-button' },
      },
      ...withMuz(),
    })
    const copy = only(wrapper.element, 'z-copy')
    const button = only(wrapper.element, 'z-copy-button')
    expect(button.tagName).toBe('BUTTON')
    expect(copy === button || copy.contains(button)).toBe(true)

    const loading = mount(MDescriptionList, {
      props: {
        items,
        loading: true,
        ui: { skeleton: 'z-skeleton', skeletonBar: 'z-bar' },
      },
      ...withMuz(),
    })
    expect(all(loading.element, 'z-skeleton')).toHaveLength(2)
    expect(all(loading.element, 'z-bar')).toHaveLength(2)
  })

  it('empty state: the avatars of orbit', () => {
    const wrapper = mount(MEmptyState, {
      props: {
        title: 'Nobody',
        orbit: [
          { name: 'Ada Lovelace' },
          'mail',
        ],
        ui: { person: 'z-person', personInitials: 'z-initials', rowDot: 'z-dot' },
        scene: 'list',
      },
      ...withMuz(),
    })
    const el = wrapper.element
    const person = only(el, 'z-person')
    expect(person.contains(only(el, 'z-initials'))).toBe(true)
    expect(only(el, 'z-initials').textContent).toContain('A')
    expect(all(el, 'z-dot').length).toBeGreaterThan(0)
  })

  it('file upload: Browse, the icon of a file, its remove button', () => {
    const wrapper = mount(MFileUpload, {
      props: {
        label: 'Files',
        multiple: true,
        modelValue: [
          { name: 'a.pdf', size: 10 },
        ],
        ui: {
          button: 'z-browse',
          buttonLabel: 'z-browse-label',
          fileIcon: 'z-file-icon',
          fileIconFormat: 'z-format',
          remove: 'z-remove',
          removeButton: 'z-remove-button',
          removeButtonIcon: 'z-remove-icon',
          details: 'z-details',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(only(el, 'z-browse').contains(only(el, 'z-browse-label'))).toBe(true)
    expect(only(el, 'z-file-icon').contains(only(el, 'z-format'))).toBe(true)
    expect(only(el, 'z-format').textContent).toBe('PDF')
    // The remove button is in its wrapper, and is not the wrapper.
    const button = only(el, 'z-remove-button')
    expect(button.tagName).toBe('BUTTON')
    expect(only(el, 'z-remove').contains(button)).toBe(true)
    expect(button.classList.contains('z-remove')).toBe(false)
    expect(button.contains(only(el, 'z-remove-icon'))).toBe(true)
    expect(only(el, 'z-details').textContent).toContain('a.pdf')
  })

  it('file icon: its paper and format', () => {
    const wrapper = mount(MFileIcon, {
      props: {
        name: 'a.csv',
        ui: { paper: 'z-paper', format: 'z-format' },
      },
    })
    expect(only(wrapper.element, 'z-paper').tagName.toLowerCase()).toBe('svg')
    expect(only(wrapper.element, 'z-format').textContent).toBe('CSV')
  })

  it('filters: the trigger and the tags', () => {
    const wrapper = mount(MFilters, {
      props: {
        filters: [
          {
            key: 'status',
            label: 'Status',
            type: 'multiselect',
            options: ['open', 'paid'],
          },
        ],
        modelValue: {
          status: ['open'],
        },
        disableAnimation: true,
        ui: {
          trigger: 'z-trigger',
          triggerLabel: 'z-trigger-label',
          countText: 'z-count',
          chip: 'z-chip',
          chipName: 'z-chip-name',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    const trigger = only(el, 'z-trigger')
    expect(trigger.hasAttribute('data-mz-filters-trigger')).toBe(true)
    expect(trigger.contains(only(el, 'z-trigger-label'))).toBe(true)
    expect(only(el, 'z-count').textContent).toBe('1')
    expect(only(el, 'z-chip').contains(only(el, 'z-chip-name'))).toBe(true)
    expect(only(el, 'z-chip-name').textContent).toContain('Status')
  })

  it('filters: the editor of a filter, under the name of its kind', () => {
    const wrapper = mount(FilterEditor, {
      props: {
        definition: { key: 'amount', label: 'Amount', type: 'numberrange' },
        value: {},
        rangeLabels: ['Min', 'Max'],
        ui: { range: 'z-range', min: 'z-min', maxInput: 'z-max-input' },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    const range = only(el, 'z-range')
    const min = only(el, 'z-min')
    expect(range.contains(min)).toBe(true)
    expect(min.textContent).toContain('Min')
    const maxInput = only(el, 'z-max-input')
    expect(maxInput.tagName).toBe('INPUT')
    expect(min.contains(maxInput)).toBe(false)
  })

  it('log viewer: its search, its buttons and its own parts', async () => {
    const entries = Array.from({ length: 3 }, (_, index) => ({
      id: index,
      time: Date.UTC(2026, 11, 5, 10, index),
      severity: 'info',
      message: `Line ${index}`,
    }))
    const wrapper = mount(MLogViewer, {
      props: {
        entries,
        searchable: true,
        disableAnimation: true,
        ui: {
          heading: 'z-heading',
          search: 'z-search',
          searchInput: 'z-search-input',
          configButton: 'z-config',
          fullscreenButton: 'z-fullscreen',
          fullscreenButtonIcon: 'z-fullscreen-icon',
          column: 'z-column',
        },
      },
      ...withMuz(),
    })
    await settle()
    const el = wrapper.element
    expect(only(el, 'z-heading').textContent).toContain('Logs')
    expect(only(el, 'z-search').contains(only(el, 'z-search-input'))).toBe(true)
    expect(only(el, 'z-search-input').tagName).toBe('INPUT')
    expect(only(el, 'z-config').tagName).toBe('BUTTON')
    const fullscreen = only(el, 'z-fullscreen')
    expect(fullscreen.hasAttribute('data-mz-fullscreen')).toBe(true)
    expect(fullscreen.contains(only(el, 'z-fullscreen-icon'))).toBe(true)
    expect(all(el, 'z-column').length).toBeGreaterThanOrEqual(2)
  })

  it('table: each checkbox by its role, the search, the pagination', () => {
    const rows = Array.from({ length: 5 }, (_, index) => ({ id: index, name: `Person ${index}` }))
    const wrapper = mount(MTable as any, {
      props: {
        rows,
        columns: [
          { key: 'name', label: 'Name' },
        ],
        label: 'People',
        selectable: true,
        searchable: true,
        pageSize: 2,
        disableAnimation: true,
        ui: {
          checkbox: 'z-checkbox',
          headerCheckbox: 'z-all',
          headerCheckboxControl: 'z-all-control',
          rowCheckbox: 'z-row',
          rowCheckboxControl: 'z-row-control',
          search: 'z-search',
          searchInput: 'z-search-input',
          pagination: 'z-pagination',
          paginationInfo: 'z-info',
          value: 'z-value',
          thLabel: 'z-th-label',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    // One select-all in the header, one checkbox per row on the page, each with its own prefix.
    expect(only(el, 'z-all').closest('th')).not.toBeNull()
    expect(all(el, 'z-row')).toHaveLength(2)
    expect(all(el, 'z-row').every(box => box.closest('td'))).toBe(true)
    expect(all(el, 'z-all-control')).toHaveLength(1)
    expect(all(el, 'z-row-control')).toHaveLength(2)
    expect(only(el, 'z-all').contains(only(el, 'z-all-control'))).toBe(true)
    expect(all(el, 'z-checkbox')).toHaveLength(3)
    expect(only(el, 'z-search').contains(only(el, 'z-search-input'))).toBe(true)
    expect(only(el, 'z-pagination').contains(only(el, 'z-info'))).toBe(true)
    expect(all(el, 'z-value').map(value => value.textContent)).toEqual(['Person 0', 'Person 1'])
    expect(only(el, 'z-th-label').textContent).toBe('Name')
  })
})
