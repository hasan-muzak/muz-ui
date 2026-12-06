import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MButton, MHero, MLandingFrame, MLandingSection, MSectionHeader, MStats } from '../src/runtime'
import { tv } from '../src/runtime/utils/tv'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

const cell = (text: string) => h('div', { class: 'cell' }, text)

describe('mLandingFrame and mLandingSection', () => {
  it('draws rails, a line across and a mark where they meet, in the frame\'s look', () => {
    const wrapper = mount(() => h(MLandingFrame, null, () => h(MLandingSection, { id: 'one' }, () => 'Content')), withMuz())
    const section = wrapper.get('section')
    expect(section.attributes('id')).toBe('one')
    expect(section.attributes('data-look')).toBe('lined')
    expect(section.findAll('.frame-mark-square')).toHaveLength(2)
    expect(section.find('.top-0.h-px').exists()).toBe(true)
    expect(wrapper.get('[data-look="lined"]').classes()).toContain('bg-background')
  })

  it('has no lines in plain, cards and soft, unless asked', () => {
    for (const look of ['plain', 'cards', 'soft'] as const) {
      const wrapper = mount(() => h(MLandingFrame, { look }, () => h(MLandingSection, null, () => 'x')), withMuz())
      expect(wrapper.find('[class*="frame-mark-"]').exists(), look).toBe(false)
      expect(wrapper.find('section .h-px').exists(), look).toBe(false)
    }
    const asked = mount(() => h(MLandingFrame, { look: 'plain' }, () => h(MLandingSection, { divider: 'top' }, () => 'x')), withMuz())
    expect(asked.find('section .h-px').exists()).toBe(true)
  })

  it('takes the mark of the frame, and its own over it', () => {
    const wrapper = mount(() => h(MLandingFrame, { mark: 'dot' }, () => [
      h(MLandingSection, { id: 'a' }),
      h(MLandingSection, { id: 'b', mark: 'circle', divider: 'both' }),
    ]), withMuz())
    expect(wrapper.findAll('#a .frame-mark-dot')).toHaveLength(2)
    expect(wrapper.findAll('#b .frame-mark-circle')).toHaveLength(4)
    expect(mount(() => h(MLandingFrame, { look: 'contrast' }, () => h(MLandingSection)), withMuz()).find('.frame-mark-square').exists()).toBe(true)
  })

  it('makes its children cells with lines and marks at their corners', () => {
    const wrapper = mount(() => h(MLandingFrame, null, () => h(MLandingSection, { columns: 3 }, () => [
      cell('a'),
      cell('b'),
      cell('c'),
    ])), withMuz())
    const grid = wrapper.get('.grid')
    expect(grid.classes()).toEqual(expect.arrayContaining([
      'gap-px',
      '@5xl/section:grid-cols-3',
      'cell:before:frame-mark-square',
      'cell:after:frame-mark-square',
    ]))
    expect(grid.findAll('.cell')).toHaveLength(3)
    const cards = mount(() => h(MLandingFrame, { look: 'cards' }, () => h(MLandingSection, { columns: 2 }, () => [
      cell('a'),
    ])), withMuz())
    expect(cards.get('.grid').classes()).toContain('cell:shadow-elevation-1')
    expect(cards.get('.grid').classes()).not.toContain('cell:before:frame-mark-square')
  })

  it('lets a flush block reach the rails in lined, and keeps the gutter and no card elsewhere', () => {
    const body = (look: 'lined' | 'cards' | 'contrast') => mount(() => h(MLandingFrame, { look }, () => h(MLandingSection, { flush: true }, () => h('div', { id: 'block' }))), withMuz())
      .get('#block')
      .element
      .parentElement!
      .className
    expect(body('lined')).toContain('px-0')
    expect(body('contrast')).toContain('px-(--mz-page-gutter)')
    expect(body('cards')).not.toContain('shadow-elevation-1')
  })

  it('makes a band a dark band across the window in contrast only, and the block in it drops its box', () => {
    const page = (look: 'lined' | 'contrast') => mount(() => h(MLandingFrame, { look }, () => h(MLandingSection, { band: true, flush: true }, () => h(MStats, {
      items: [
        { value: 1, label: 'A' },
      ],
    }))), withMuz())
    const contrast = page('contrast')
    const section = contrast.get('section')
    expect(section.element.closest('[data-mz-scheme]')!.getAttribute('data-mz-scheme')).toBe('dark')
    expect(section.find('div').classes()).not.toContain('px-(--mz-page-gutter)')
    expect(contrast.findAll('section')[1]!.classes()).toContain('bg-transparent')
    const lined = page('lined')
    expect(lined.get('section').element.closest('[data-mz-scheme]')).toBeNull()
  })

  it('is a card in cards only with panel, so a block that draws its own cards is not nested in one', () => {
    const body = (panel: boolean) => mount(() => h(MLandingFrame, { look: 'cards' }, () => h(MLandingSection, { panel }, () => h('div', { id: 'block' }))), withMuz())
      .get('#block')
      .element
      .parentElement!
      .className
    expect(body(false)).not.toContain('shadow-elevation-1')
    expect(body(true)).toContain('shadow-elevation-1')
  })

  it('puts a band in its own scheme, and draws nothing when bare', () => {
    const band = mount(() => h(MLandingSection, { scheme: 'dark' }, () => 'x'), withMuz())
    expect(band.get('[data-mz-scheme="dark"] > section').classes()).toContain('bg-background')
    const bare = mount(() => h(MLandingFrame, null, () => h(MLandingSection, { bare: true }, () => 'x')), withMuz())
    expect(bare.find('section [aria-hidden]').exists()).toBe(false)
  })

  it('draws guides behind the content and marks where they meet the lines', () => {
    const wrapper = mount(() => h(MLandingFrame, { guides: 4 }, () => h(MLandingSection)), withMuz())
    expect(wrapper.findAll('section .w-px')).toHaveLength(3)
    expect(wrapper.findAll('section .frame-mark-square')).toHaveLength(5)
    expect(wrapper.get('section .w-px').attributes('style')).toContain('calc(1 * (100% - 3px) / 4 + 0px)')
  })

  it('sets the width and gutter of the page, in rem from a number', () => {
    const wrapper = mount(MLandingFrame, {
      props: { width: 960, gutter: '2rem' },
      ...withMuz(),
    })
    expect(wrapper.attributes('style')).toContain('--mz-page-width: 60rem')
    expect(wrapper.attributes('style')).toContain('--mz-page-gutter: 2rem')
  })

  it('gives buttons the corners of the look', () => {
    const wrapper = mount(() => h(MLandingFrame, { look: 'contrast' }, () => h(MButton, null, () => 'Go')), withMuz())
    expect(wrapper.get('button').classes()).toContain('rounded-none')
  })
})

describe('mSectionHeader', () => {
  it('is a heading with an eyebrow, a description and actions', () => {
    const wrapper = mount(MSectionHeader, {
      props: { eyebrow: 'Platform', title: 'Ship', description: 'Fast.' },
      slots: {
        actions: () => h(MButton, null, () => 'Go'),
      },
      ...withMuz(),
    })
    expect(wrapper.get('h2').text()).toBe('Ship')
    expect(wrapper.text()).toContain('Platform')
    expect(wrapper.text()).toContain('Fast.')
    expect(wrapper.get('button').text()).toBe('Go')
  })

  it('reads the look of the frame around it', () => {
    const wrapper = mount(() => h(MLandingFrame, { look: 'soft' }, () => h(MSectionHeader, { eyebrow: 'x', title: 'y' })), withMuz())
    expect(wrapper.get('header').attributes('data-look')).toBe('soft')
    expect(wrapper.get('header [class*="rounded-pill"]').text()).toBe('x')
  })
})

describe('mHero', () => {
  it('is the page\'s h1 with an announcement link and larger buttons', () => {
    const wrapper = mount(MHero, {
      props: { title: 'Ship', announcement: 'New', announcementHref: '/news' },
      slots: {
        actions: () => h(MButton, null, () => 'Start'),
      },
      ...withMuz(),
    })
    expect(wrapper.get('h1').text()).toBe('Ship')
    expect(wrapper.get('a[href="/news"]').text()).toContain('New')
    expect(wrapper.get('button').classes()).toContain('h-10')
  })

  it('is a dark band in contrast, and a dark band above its media in overlap', () => {
    const contrast = mount(() => h(MLandingFrame, { look: 'contrast' }, () => h(MHero, { title: 'x' })), withMuz())
    expect(contrast.get('[data-mz-scheme="dark"] > section h1').text()).toBe('x')
    const overlap = mount(MHero, {
      props: { title: 'x', layout: 'overlap' },
      slots: {
        media: () => h('img', { alt: '' }),
      },
      ...withMuz(),
    })
    expect(overlap.get('[data-mz-scheme="dark"] h1').text()).toBe('x')
    expect(overlap.find('[data-mz-scheme="dark"] img').exists()).toBe(false)
  })

  it('colours its announcement itself, so it reads in the dark band of overlap in every look', () => {
    for (const look of [
      'lined',
      'plain',
      'cards',
      'contrast',
      'soft',
    ] as const) {
      const wrapper = mount(MHero, {
        props: {
          title: 'x',
          layout: 'overlap',
          look,
          announcement: 'New',
        },
        ...withMuz(),
      })
      const pill = wrapper.get('[data-mz-scheme="dark"] h1').element.parentElement!.parentElement!.querySelector('span')!
      // A text colour of its own: one of the scheme's roles, never left to inherit.
      expect(pill.className, look).toMatch(/\btext-(?:on-surface|on-surface-variant|tone|inverse-on-surface)\b/)
    }
  })
})

describe('landing on the server', () => {
  it('renders the same on the server and hydrates without warnings', async () => {
    const App = {
      render: () => h(MLandingFrame, { guides: 3 }, () => [
        h(MHero, { title: 'Ship', announcement: 'New', layout: 'split' }, {
          actions: () => h(MButton, null, () => 'Go'),
          media: () => h('div', 'media'),
          visual: () => h('canvas'),
        }),
        h(MLandingSection, { columns: 3, background: 'dots' }, () => [
          cell('a'),
          cell('b'),
        ]),
        h(MLandingSection, { scheme: 'dark' }, () => h(MSectionHeader, { title: 'End', layout: 'split' })),
      ]),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const html = await renderToString(server)
    const container = document.createElement('div')
    container.innerHTML = html
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz())
    client.mount(container)
    await nextTick()
    expect(warnings).toEqual([])
    expect(container.innerHTML).toBe(html)
  })
})

describe('landing utilities', () => {
  it('lets a mark or a pattern replace another', () => {
    const merge = (base: string, override: string): string => tv({ base })({ class: override })
    expect(merge('frame-mark-plus', 'frame-mark-dot')).toBe('frame-mark-dot')
    expect(merge('pattern-dots', 'pattern-hatch')).toBe('pattern-hatch')
    expect(merge('pattern-dots', 'bg-none')).toBe('bg-none')
  })
})
