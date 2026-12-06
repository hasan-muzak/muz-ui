import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { computed, defineComponent, h, provide } from 'vue'
import { LANDING_LOOK, MFeatureGrid, MHero, MLandingFrame, MLandingSection, MSectionHeader, MStats, useLandingLook } from '../src/runtime'
import Marquee from '../src/runtime/internal/Marquee.vue'
import { tokensToVars } from '../src/runtime/utils/tokens'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

/** A frame that sets the look of every block inside, as the page's frame does. */
const Frame = defineComponent({
  props: {
    look: { type: String, required: true },
  },
  setup(props, { slots }) {
    provide(LANDING_LOOK, computed(() => props.look as never))
    return () => h('div', slots.default?.())
  },
})

describe('the look of landing blocks', () => {
  it('is lined without a frame, the frame\'s inside one, and a block\'s own wins', () => {
    const items = [
      { value: 1, label: 'A' },
    ]
    const alone = mount(MStats, {
      props: { items },
      ...withMuz(),
    })
    expect(alone.get('section').attributes('data-look')).toBe('lined')

    const framed = mount(Frame, {
      props: { look: 'soft' },
      slots: {
        default: () => [
          h(MStats, { items }),
          h(MFeatureGrid, {
            items: [
              { title: 'x' },
            ],
            look: 'contrast',
          }),
        ],
      },
      ...withMuz(),
    })
    const [stats, grid] = framed.findAll('section')
    expect(stats!.attributes('data-look')).toBe('soft')
    expect(grid!.attributes('data-look')).toBe('contrast')
  })

  it('makes contrast a dark band through a local provider', () => {
    const wrapper = mount(MStats, {
      props: {
        items: [
          { value: 1, label: 'A' },
        ],
        look: 'contrast',
      },
      ...withMuz(),
    })
    expect(wrapper.get('section').element.closest('[data-mz-scheme]')!.getAttribute('data-mz-scheme')).toBe('dark')
  })

  it('resolves to lined with no frame and no prop', () => {
    let seen = ''
    mount(defineComponent({
      setup() {
        seen = useLandingLook(() => undefined).value
        return () => null
      },
    }), withMuz())
    expect(seen).toBe('lined')
  })
})

describe('the tone of landing blocks', () => {
  const items = [
    { value: 1, label: 'A' },
  ]

  it('takes the frame\'s colour, its own over it, and primary alone', () => {
    const framed = mount(() => h(MLandingFrame, { color: 'info' }, () => [
      h(MStats, { items }),
      h(MStats, { items, color: 'success' }),
      h(MLandingSection, { color: 'warning' }, () => h(MStats, { items })),
    ]), withMuz())
    // The stats, the stats, the section and the stats in it.
    const [inherited, own, , inSection] = framed.findAll('section').map(s => s.classes())
    expect(framed.get('[data-look]').classes()).toContain('tone-info')
    expect(inherited).toContain('tone-info')
    expect(own).toContain('tone-success')
    expect(inSection).toContain('tone-warning')

    const alone = mount(MStats, {
      props: { items },
      ...withMuz(),
    })
    expect(alone.get('section').classes()).toContain('tone-primary')
  })

  it('is tertiary in soft when no colour was chosen anywhere, as a tint of the black primary is grey', () => {
    const alone = mount(MStats, {
      props: { items, look: 'soft' },
      ...withMuz(),
    })
    expect(alone.get('section').classes()).toContain('tone-tertiary')
    const framed = mount(() => h(MLandingFrame, { look: 'soft' }, () => h(MStats, { items })), withMuz())
    expect(framed.get('section').classes()).toContain('tone-tertiary')
    const chosen = mount(() => h(MLandingFrame, { look: 'soft', color: 'primary' }, () => h(MStats, { items })), withMuz())
    expect(chosen.get('section').classes()).toContain('tone-primary')
  })
})

describe('marquee', () => {
  it('has a copy that screen readers and the keyboard skip, so the loop has no seam', () => {
    const wrapper = mount(Marquee, {
      slots: {
        default: () => h('a', { href: '#a' }, 'Acme'),
      },
      ...withMuz(),
    })
    const links = wrapper.findAll('a')
    expect(links).toHaveLength(2)
    const copy = links[1]!.element.closest('[aria-hidden="true"]')!
    expect(copy.hasAttribute('inert')).toBe(true)
    expect(wrapper.find('.animate-marquee-x').exists()).toBe(true)
    // Less motion asked for in CSS: the copy hides and the track wraps, before any script.
    expect(copy.className).toContain('motion-reduce:hidden')
  })

  it('is one still, wrapped row when it must not move', () => {
    const wrapper = mount(Marquee, {
      props: { still: true },
      slots: {
        default: () => h('span', 'Acme'),
      },
      ...withMuz(),
    })
    expect(wrapper.findAll('span')).toHaveLength(1)
    expect(wrapper.find('[aria-hidden="true"]').exists()).toBe(false)
    expect(wrapper.find('.animate-marquee-x').exists()).toBe(false)
  })
})

describe('highlight', () => {
  it('sets the words of a title in the accent colour, in the hero and the section header', () => {
    for (const component of [MHero, MSectionHeader]) {
      const wrapper = mount(component, {
        ...withMuz(),
        props: { title: 'Jobs that always finish', highlight: 'Always Finish' },
      })
      const heading = wrapper.find('h1, h2')
      expect(heading.text()).toBe('Jobs that always finish')
      expect(heading.find('span').text()).toBe('always finish')
      expect(heading.find('span').classes()).toContain('text-tone')
    }
  })

  it('draws the title as it is when it does not have the words', () => {
    const wrapper = mount(MSectionHeader, {
      ...withMuz(),
      props: { title: 'Pricing', highlight: 'always finish' },
    })
    expect(wrapper.find('h2').text()).toBe('Pricing')
    expect(wrapper.find('h2 span').exists()).toBe(false)
  })
})

describe('the showcase of a feature grid', () => {
  const items = [
    { title: 'Retries', description: 'Every step retries on its own.' },
    { title: 'Sleep', description: 'Wait for a day.' },
  ]

  it('lists the features as tabs and shows the text and media of the open one', async () => {
    const wrapper = mount(MFeatureGrid, {
      ...withMuz(),
      attachTo: document.body,
      props: { items, layout: 'showcase' },
      slots: {
        media: ({ item }: { item: { title: string } }) => h('i', `media of ${item.title}`),
      },
    })
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs.map(tab => tab.attributes('aria-selected'))).toEqual(['true', 'false'])
    expect(wrapper.text()).toContain('Every step retries on its own.')
    expect(wrapper.text()).not.toContain('Wait for a day.')
    expect(wrapper.find('[role="tabpanel"][data-state="active"]').text()).toBe('media of Retries')

    await wrapper.findAll('[role="tab"]')[1]!.trigger('mousedown')
    await flushPromises()
    expect(wrapper.emitted('update:active')?.at(-1)).toEqual([1])
    await wrapper.setProps({ active: 1 })
    await flushPromises()
    expect(wrapper.text()).toContain('Wait for a day.')
    expect(wrapper.find('[role="tabpanel"][data-state="active"]').text()).toBe('media of Sleep')
    wrapper.unmount()
  })

  it('puts the media between the title and the description', () => {
    const wrapper = mount(MFeatureGrid, {
      ...withMuz(),
      props: { items, mediaPlacement: 'between' },
      slots: {
        media: () => h('i', 'media'),
      },
    })
    const cell = wrapper.find('li')
    expect(cell.text()).toBe('RetriesmediaEvery step retries on its own.')
  })
})

describe('token overrides', () => {
  it('writes a pair as a colour that follows the scheme', () => {
    expect(tokensToVars({
      'color-background': ['#fff', '#000'],
      'shape-md': '2px',
    })).toEqual({
      '--mz-color-background': 'light-dark(#fff, #000)',
      '--mz-shape-md': '2px',
    })
  })
})
