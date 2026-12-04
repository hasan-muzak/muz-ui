import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, ref } from 'vue'
import { MAutocomplete, MCombobox, MHighlight, MSelect } from '../src/runtime'
import { createRank, fold, matchParts } from '../src/runtime/utils/search'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

describe('searching', () => {
  it('does not care about capitals and accents', () => {
    for (const text of [
      'İSTANBUL',
      'istanbul',
      'Istanbul',
      'ıstanbul',
    ])
      expect(fold(text)).toBe('istanbul')
    expect(fold('Şanlıurfa Straße Łódź Ærø')).toBe('sanliurfa strasse lodz aero')
  })

  it('ranks what fits better first, and wants every word', () => {
    const rank = createRank('ka an')
    const text = (label: string, rest = '') => ({
      label: fold(label),
      rest: fold(rest),
    })
    expect(rank(text('Ka an'))).toBe(0)
    expect(rank(text('Ka Anton'))).toBe(1)
    expect(rank(text('Anna Kaya'))).toBe(2)
    expect(rank(text('Ankara'))).toBe(3)
    expect(rank(text('Kaya', 'anna@example.com'))).toBe(4)
    expect(rank(text('Kaya'))).toBeUndefined()
  })

  it('finds the place in the original text', () => {
    const marked = (text: string, query: string) => matchParts(text, query).map(part => part.isMatch
      ? `[${part.text}]`
      : part.text).join('')
    expect(marked('İstanbul', 'ISTAN')).toBe('[İstan]bul')
    expect(marked('Große Straße', 'strasse')).toBe('Große [Straße]')
    expect(marked('Große', 'gros')).toBe('[Groß]e')
    expect(marked('Ada Kaya', 'kaya ada')).toBe('[Ada] [Kaya]')
    expect(marked('Crème brûlée', 'creme b')).toBe('[Crème b]rûlée')
    // The start of a word is better than the middle of one before it.
    expect(marked('Founder Designer', 'de')).toBe('Founder [De]signer')
    expect(marked('Ada', '')).toBe('Ada')
    expect(marked('Ada', 'x')).toBe('Ada')
    expect(marked('👩‍🚀 Ada', 'ada')).toBe('👩‍🚀 [Ada]')
  })

  it('marks it', () => {
    const wrapper = mount(MHighlight, {
      ...withMuz(),
      props: { text: 'İzmir', query: 'iz' },
    })
    expect(wrapper.find('mark').text()).toBe('İz')
    expect(wrapper.text()).toBe('İzmir')
  })
})

const CITIES = ['Ankara', 'Bursa', 'İstanbul', 'İzmir']

function bound(component: any, props: Record<string, any> = {}, initial: any = null, slots: any = {}) {
  const model = ref(initial)
  const wrapper = mount({
    render: () => h('form', [
      h(component, {
        'options': CITIES,
        ...props,
        'modelValue': model.value,
        'onUpdate:modelValue': (value: any) => {
          model.value = value
        },
      }, slots),
    ]),
  }, withMuz())
  const box = wrapper.find<HTMLInputElement>('[role=combobox]')
  return {
    model,
    wrapper,
    box,
    options: () => [
      ...document.querySelectorAll<HTMLElement>('[role=option]'),
    ],
    active: () => {
      const id = box.attributes('aria-activedescendant')
      return id
        ? document.getElementById(id)!.textContent!.replace(/^(?:check_box(?:_outline_blank)?|add)|check$/, '').trim()
        : undefined
    },
    isOpen: () => box.attributes('aria-expanded') === 'true',
    async press(...keys: string[]) {
      for (const key of keys) {
        box.element.focus()
        await box.trigger('keydown', { key })
        await settle()
      }
    },
    async write(value: string) {
      box.element.focus()
      box.element.value = value
      await box.trigger('input')
      await settle()
    },
    async click() {
      await box.trigger('click')
      await settle()
    },
    async choose(label: string) {
      const row = [
        ...document.querySelectorAll<HTMLElement>('[role=option]'),
      ].find(el => el.textContent!.includes(label))!
      row.click()
      await settle()
    },
    async leave() {
      box.element.blur()
      await settle()
    },
    data: (name: string) => new FormData(wrapper.element as HTMLFormElement).getAll(name),
  }
}

describe('mSelect', () => {
  it('opens, chooses and closes', async () => {
    const { model, box, click, choose, options, isOpen } = bound(MSelect)
    expect(box.element.tagName).toBe('BUTTON')
    await click()
    expect(isOpen()).toBe(true)
    expect(options().map(el => el.getAttribute('aria-selected'))).toEqual(['false', 'false', 'false', 'false'])
    await choose('Bursa')
    expect(model.value).toBe('Bursa')
    expect(isOpen()).toBe(false)
    expect(box.text()).toBe('Bursa')
  })

  it('works with the keys', async () => {
    const { model, press, active, isOpen } = bound(MSelect, {
      options: [
        { value: 1, label: 'One', disabled: true },
        { value: 2, label: 'Two' },
        { type: 'divider' },
        {
          label: 'More',
          options: [
            { value: 3, label: 'Three' },
            { value: 4, label: 'Four', disabled: true },
          ],
        },
      ],
    })
    await press('ArrowDown')
    expect(active()).toBe('Two')
    await press('ArrowDown')
    expect(active()).toBe('Three')
    await press('ArrowDown')
    expect(active()).toBe('Three')
    await press('Enter')
    expect(model.value).toBe(3)
    expect(isOpen()).toBe(false)
    await press('Home', ' ')
    expect(model.value).toBe(2)
  })

  it('goes to what is typed', async () => {
    const { press, active } = bound(MSelect, {
      options: [
        'New Delhi',
        'New York',
        'Nice',
        'Oslo',
      ],
    })
    await press('n', 'e', 'w', ' ', 'y')
    expect(active()).toBe('New York')
  })

  it('goes round with the same letter', async () => {
    const { press, active } = bound(MSelect)
    await press('i')
    expect(active()).toBe('İstanbul')
    await press('i')
    expect(active()).toBe('İzmir')
    await press('i')
    expect(active()).toBe('İstanbul')
  })

  it('takes more than one', async () => {
    const { model, box, click, choose, isOpen, wrapper } = bound(MSelect, { multiple: true, name: 'city', selectAllLabel: 'All' }, ['Bursa'])
    await click()
    await choose('Ankara')
    expect(model.value).toEqual(['Bursa', 'Ankara'])
    expect(isOpen()).toBe(true)
    expect(box.text()).toBe('Bursa, Ankara')
    // What the form sends. The DOM of the tests does not know how options are selected.
    expect(wrapper.find('select[name=city][multiple]').findAll('option').map(option => option.attributes('value'))).toEqual(['Bursa', 'Ankara'])
    await choose('All')
    expect(model.value).toHaveLength(4)
    await choose('All')
    expect(model.value).toEqual([])
  })

  it('has tags that can be removed', async () => {
    const { model, wrapper, isOpen } = bound(MSelect, { multiple: true, tags: true, maxTags: 2 }, ['Bursa', 'Ankara', 'İzmir'])
    expect(wrapper.findAll('[data-mz-removable]')).toHaveLength(2)
    expect(wrapper.text()).toContain('+1')
    await wrapper.find('[data-mz-remove]').trigger('click')
    await settle()
    expect(model.value).toEqual(['Ankara', 'İzmir'])
    expect(isOpen()).toBe(false)
  })

  it('stays closed when it cannot be changed', async () => {
    for (const state of ['readonly', 'disabled', 'loading']) {
      const { click, press, isOpen } = bound(MSelect, { [state]: true })
      await click()
      await press('ArrowDown')
      expect(isOpen(), state).toBe(state === 'loading')
    }
  })

  it('is part of a form', async () => {
    const { model, wrapper, choose, click, box } = bound(MSelect, { name: 'city', required: true })
    const form = wrapper.element as HTMLFormElement
    expect(form.checkValidity()).toBe(false)
    await settle()
    expect(box.attributes('aria-invalid')).toBe('true')
    await click()
    await choose('Bursa')
    expect(wrapper.findAll('select option').map(option => option.attributes('value'))).toEqual(['', 'Bursa'])
    form.reset()
    await new Promise(resolve => setTimeout(resolve))
    await settle()
    expect(model.value).toBe(null)
  })

  it('keeps its value through a reset', async () => {
    const { model, wrapper, data } = bound(MSelect, { name: 'city' }, 'İzmir')
    ;(wrapper.element as HTMLFormElement).reset()
    await new Promise(resolve => setTimeout(resolve))
    await settle()
    expect(model.value).toBe('İzmir')
    expect(data('city')).toEqual(['İzmir'])
  })

  it('can be cleared', async () => {
    const { model, press, wrapper } = bound(MSelect, { clearable: true }, 'İzmir')
    expect(wrapper.find('[aria-label=Clear]').exists()).toBe(true)
    await press('Delete')
    expect(model.value).toBe(null)
    expect(wrapper.find('[aria-label=Clear]').exists()).toBe(false)
  })

  it('does not change by itself', async () => {
    const onUpdate = vi.fn()
    mount(MSelect, {
      ...withMuz(),
      props: { 'options': CITIES, 'modelValue': 'Elsewhere', 'onUpdate:modelValue': onUpdate },
    })
    await settle()
    expect(onUpdate).not.toHaveBeenCalled()
    expect(document.querySelector('[role=combobox]')!.textContent).toContain('Elsewhere')
  })

  it('has false and 0 as values', async () => {
    const { box, click, choose, model } = bound(MSelect, {
      options: [
        { value: false, label: 'Off' },
        { value: 0, label: 'Zero' },
      ],
    }, false)
    expect(box.text()).toBe('Off')
    await click()
    await choose('Zero')
    expect(model.value).toBe(0)
    expect(box.text()).toBe('Zero')
  })
})

describe('mAutocomplete', () => {
  it('finds, marks and takes the first', async () => {
    const { model, box, write, options, active, press } = bound(MAutocomplete)
    await write('iz')
    expect(options()).toHaveLength(1)
    expect(document.querySelector('mark')!.textContent).toBe('İz')
    expect(active()).toBe('İzmir')
    await press('Enter')
    expect(model.value).toBe('İzmir')
    expect(box.element.value).toBe('İzmir')
  })

  it('goes back to what is selected', async () => {
    const { model, box, write, leave } = bound(MAutocomplete, {}, 'Bursa')
    expect(box.element.value).toBe('Bursa')
    await write('nothing')
    expect(document.querySelector('[role=status]')!.textContent).toContain('No results')
    await leave()
    expect(box.element.value).toBe('Bursa')
    expect(model.value).toBe('Bursa')
  })

  it('takes a name typed in full, and empties', async () => {
    const { model, box, write, leave } = bound(MAutocomplete, {}, 'Bursa')
    await write('istanbul')
    await leave()
    expect(model.value).toBe('İstanbul')
    expect(box.element.value).toBe('İstanbul')
    await write('')
    expect(model.value).toBe(null)
  })

  it('takes more than one, and Backspace removes the last', async () => {
    const { model, box, write, press } = bound(MAutocomplete, { multiple: true }, ['Ankara'])
    await write('bur')
    await press('Enter')
    expect(model.value).toEqual(['Ankara', 'Bursa'])
    expect(box.element.value).toBe('')
    await press('Backspace')
    expect(model.value).toEqual(['Ankara'])
  })

  it('leaves the search to a server, and keeps labels', async () => {
    const options = ref([
      { value: 1, label: 'Ada' },
    ])
    const search = ref('')
    const model = ref<number | null>(1)
    const wrapper = mount({
      render: () => h(MAutocomplete, {
        'options': options.value,
        'filter': false,
        'modelValue': model.value,
        'onUpdate:modelValue': (value: unknown) => {
          model.value = value as number | null
        },
        'search': search.value,
        'onUpdate:search': (value: string) => {
          search.value = value
        },
      }),
    }, withMuz())
    const input = wrapper.find('input')
    input.element.focus()
    await input.setValue('ber')
    await settle()
    expect(search.value).toBe('ber')
    expect(document.querySelectorAll('[role=option]')).toHaveLength(1)
    options.value = [
      { value: 2, label: 'Berk' },
    ]
    await settle()
    input.element.blur()
    await settle()
    expect(search.value).toBe('')
    expect(input.element.value).toBe('Ada')
  })

  it('uses your filter and leaves the order', async () => {
    const { write, options } = bound(MAutocomplete, {
      filter: (option: any, search: string) => option.value.length > search.length + 3,
    })
    await write('zz')
    expect(options().map(el => el.textContent!.trim())).toEqual(['Ankara', 'İstanbul'])
  })

  it('puts only some of thousands in the page', async () => {
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockReturnValue(32)
    const { click, options } = bound(MAutocomplete, {
      options: Array.from({ length: 5000 }, (_, index) => index),
    })
    await click()
    expect(options().length).toBeLessThan(50)
    vi.restoreAllMocks()
  })
})

describe('mCombobox', () => {
  it('takes any text, and the value of an option', async () => {
    const { model, box, write, leave, isOpen } = bound(MCombobox, {
      options: [
        { value: 'tr', label: 'Türkiye' },
      ],
    })
    await write('Atlantis')
    expect(model.value).toBe('Atlantis')
    expect(isOpen()).toBe(false)
    await write('turkiye')
    expect(model.value).toBe('tr')
    await leave()
    expect(box.element.value).toBe('Türkiye')
    await write('')
    expect(model.value).toBe(null)
  })

  it('adds with Enter and when it is left', async () => {
    const { model, write, press, leave, active } = bound(MCombobox, { multiple: true }, [])
    await write('Van')
    expect(active()).toBe('Add “Van”')
    await press('Enter')
    await write('bursa')
    await press('Enter')
    // Once more does not take it away.
    await write('BURSA')
    await press('Enter')
    await write(' Muş ')
    await leave()
    expect(model.value).toEqual(['Van', 'Bursa', 'Muş'])
  })

  it('cuts at separators', async () => {
    const { model, box, write } = bound(MCombobox, {
      multiple: true,
      separators: [',', ';'],
      options: undefined,
    }, [])
    await write('a, b;c, d')
    expect(model.value).toEqual(['a', 'b', 'c'])
    expect(box.element.value).toBe('d')
  })
})
