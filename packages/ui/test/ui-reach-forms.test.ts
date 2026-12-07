import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { MAutocomplete, MCheckbox, MCheckboxGroup, MDateField, MFileField, MNumberField, MRadioGroup, MSelect, MSlider, MTextField } from '../src/runtime'
import { button, settle, withMuz } from './overlay-utils'

// Unmounting takes the panels in the page with it.
enableAutoUnmount(afterEach)

const one = (selector: string) => document.querySelector<HTMLElement>(selector)
function every(selector: string) {
  return [
    ...document.querySelectorAll<HTMLElement>(selector),
  ]
}

describe('ui reaches the parts of the fields and the components inside them', () => {
  it('field: the icons, the icon of a button and the steps', async () => {
    mount(MTextField, {
      ...withMuz(),
      props: {
        label: 'Mail',
        icon: 'mail',
        clearable: true,
        modelValue: 'ada',
        ui: { leadingIcon: 'x-lead', buttonIcon: 'x-button-icon', notchLabel: 'x-notch' },
      },
    })
    await settle()
    expect(one('.x-lead')!.textContent).toBe('mail')
    expect(one('.x-button-icon')!.closest('button')!.getAttribute('aria-label')).toBe('Clear')

    mount(MNumberField, {
      ...withMuz(),
      props: {
        label: 'Guests',
        modelValue: 2,
        ui: { steps: 'x-steps', step: 'x-step', stepIcon: 'x-step-icon' },
      },
    })
    await settle()
    expect(every('.x-step')).toHaveLength(2)
    expect(every('.x-step-icon').every(icon => icon.parentElement!.classList.contains('x-step'))).toBe(true)
    expect(one('.x-steps')!.contains(one('.x-step'))).toBe(true)
  })

  it('file field: the browse button and its label under `browse`, the tags under `tag`', async () => {
    mount(MFileField, {
      ...withMuz(),
      props: {
        label: 'Files',
        multiple: true,
        browseLabel: 'Browse',
        modelValue: [
          new File(['a'], 'notes.txt'),
        ],
        ui: {
          browse: 'x-browse',
          browseLabel: 'x-browse-label',
          tag: 'x-tag',
          tagRemove: 'x-tag-remove',
          fileSize: 'x-tag-size',
        },
      },
    })
    await settle()
    const browse = one('.x-browse')!
    expect(browse.tagName).toBe('BUTTON')
    expect(browse.querySelector('.x-browse-label')!.textContent).toContain('Browse')
    const tag = one('.x-tag')!
    expect(tag.textContent).toContain('notes.txt')
    expect(tag.querySelector('.x-tag-remove')).not.toBe(null)
    expect(tag.querySelector('.x-tag-size')).not.toBe(null)
  })

  it('select: its tags under `tag`, the arrow, and the rows of the panel', async () => {
    const options = [
      { value: 'a', label: 'Ankara' },
      { value: 'b', label: 'Bursa' },
    ]
    const tags = mount(MSelect, {
      ...withMuz(),
      props: {
        label: 'Cities',
        options,
        multiple: true,
        tags: true,
        modelValue: ['a'],
        ui: { tag: 'x-tag', tagRemove: 'x-tag-remove', arrow: 'x-arrow' },
      },
    })
    await settle()
    expect(one('.x-tag')!.textContent).toContain('Ankara')
    expect(one('.x-tag')!.querySelector('.x-tag-remove')).not.toBe(null)
    expect(one('.x-arrow')!.textContent).toBe('keyboard_arrow_down')
    tags.unmount()

    const wrapper = mount(MSelect, {
      ...withMuz(),
      props: {
        label: 'City',
        options,
        modelValue: 'b',
        ui: {
          menu: 'x-menu',
          option: 'x-option',
          optionTitle: 'x-title',
          optionCheck: 'x-check',
          optionCheckIcon: 'x-check-icon',
        },
      },
    })
    await wrapper.find('[role=combobox]').trigger('click')
    await settle()
    expect(every('.x-option')).toHaveLength(2)
    expect(every('.x-title').map(title => title.textContent)).toEqual(['Ankara', 'Bursa'])
    expect(one('.x-menu')!.contains(one('.x-option'))).toBe(true)
    // Only the selected row has its mark.
    expect(every('.x-check-icon')).toHaveLength(1)
    expect(one('.x-check-icon')!.closest('[role=option]')!.textContent).toContain('Bursa')
  })

  it('autocomplete: the marks of what was found under `highlight`', async () => {
    const wrapper = mount(MAutocomplete, {
      ...withMuz(),
      props: {
        label: 'City',
        options: ['İzmir', 'Ankara'],
        modelValue: null,
        ui: { highlightMark: 'x-mark' },
      },
    })
    const box = wrapper.find<HTMLInputElement>('[role=combobox]')
    box.element.focus()
    box.element.value = 'iz'
    await box.trigger('input')
    await settle()
    expect(one('mark.x-mark')!.textContent).toBe('İz')
  })

  it('date field: the panel under `panel`, the calendar under `calendar`', async () => {
    mount(MDateField, {
      ...withMuz(),
      props: {
        label: 'Day',
        modelValue: '2026-12-05',
        ui: {
          panel: 'x-panel',
          panelBody: 'x-panel-body',
          calendar: 'x-calendar',
          calendarDay: 'x-day',
          parts: 'x-parts',
        },
      },
    })
    await settle()
    button('Choose a date').click()
    await settle()
    const panel = one('.x-panel')!
    expect(panel.querySelector('.x-panel-body')!.querySelector('.x-parts')).not.toBe(null)
    expect(panel.querySelector('.x-calendar')).not.toBe(null)
    expect(one('[data-date="2026-12-17"]')!.classList.contains('x-day')).toBe(true)
  })

  it('slider: its rail, icons and the input in a thumb', async () => {
    mount(MSlider, {
      ...withMuz(),
      props: {
        label: 'Volume',
        icon: 'volume_down',
        modelValue: 40,
        ui: {
          rail: 'x-rail',
          icon: 'x-icon',
          input: 'x-input',
          thumb: 'x-thumb',
        },
      },
    })
    await settle()
    expect(one('.x-icon')!.textContent).toBe('volume_down')
    expect(one('.x-rail')!.contains(one('.x-thumb'))).toBe(true)
    expect(one('.x-thumb')!.querySelector('input.x-input')).not.toBe(null)
  })

  it('choice: the badge under `badge`, the options of a group under `option`, select all under `all`', async () => {
    const single = mount(MCheckbox, {
      ...withMuz(),
      props: {
        label: 'Beta',
        badge: 'New',
        ui: { badge: 'x-badge', badgeLabel: 'x-badge-label' },
      },
    })
    await settle()
    expect(one('.x-badge')!.querySelector('.x-badge-label')!.textContent).toContain('New')
    single.unmount()

    const group = mount(MCheckboxGroup, {
      ...withMuz(),
      props: {
        label: 'Notify',
        selectAll: 'All',
        modelValue: [],
        options: [
          { value: 'a', label: 'Mentions' },
          { value: 'b', label: 'Replies' },
        ],
        ui: { optionLabel: 'x-option-label', allLabel: 'x-all-label' },
      },
    })
    await settle()
    expect(every('.x-option-label').map(label => label.textContent!.trim())).toEqual(['Mentions', 'Replies'])
    expect(one('.x-all-label')!.textContent!.trim()).toBe('All')
    group.unmount()

    mount(MRadioGroup, {
      ...withMuz(),
      props: {
        label: 'Plan',
        options: [
          { value: 'a', label: 'Free' },
        ],
        ui: { option: 'x-radio', optionMark: 'x-mark' },
      },
    })
    await settle()
    expect(one('.x-radio')!.querySelector('svg.x-mark')).not.toBe(null)
  })
})
