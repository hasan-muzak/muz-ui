import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import { MAccordion, MAccordionItem, MAlert, MButton, MDialog, MDrawer, MPopover, MTooltip } from '../src/runtime'
import MCodeBlock from '../src/runtime/components/code-block/CodeBlock.vue'
import MCodeGroup from '../src/runtime/components/code-group/CodeGroup.vue'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

/** Each component with a container of its own, and how to find that container. */
const surfaces = {
  MAlert: [
    MAlert,
    '[role="status"]',
    { description: 'x' },
  ],
  MAccordion: [MAccordion, '[data-variant]', {}],
  MCodeBlock: [
    MCodeBlock,
    '[data-lang]',
    { code: 'x' },
  ],
  MCodeGroup: [
    MCodeGroup,
    '[data-mz-code-group]',
    {
      files: [
        { name: 'x.ts', code: 'x' },
      ],
    },
  ],
  MDialog: [
    MDialog,
    '[role="dialog"]',
    { open: true, title: 'x' },
  ],
  MDrawer: [
    MDrawer,
    '[role="dialog"]',
    { open: true, title: 'x' },
  ],
  MPopover: [
    MPopover,
    '[data-reka-popper-content-wrapper] > [role="dialog"]',
    { open: true, title: 'x' },
  ],
  MTooltip: [
    MTooltip,
    '[data-reka-popper-content-wrapper] > [data-variant]',
    { open: true, text: 'x' },
  ],
} as const

async function classes(name: keyof typeof surfaces, props: object, options: object = {}): Promise<string[]> {
  const [component, selector, base] = surfaces[name]
  const wrapper = mount(component as any, {
    props: {
      ...base,
      ...props,
    },
    slots: name === 'MTooltip'
      ? {
          default: () => h(MButton, null, () => 'x'),
        }
      : {},
    ...withMuz({ disableAnimation: true, ...options }),
  })
  await settle()
  await vi.waitFor(() => expect(document.querySelector(selector)).not.toBeNull())
  const list = [
    ...document.querySelector(selector)!.classList,
  ]
  wrapper.unmount()
  return list
}
const shadows = (list: string[]) => list.filter(name => name.startsWith('shadow'))

describe('elevation and bordered', () => {
  for (const name of Object.keys(surfaces) as (keyof typeof surfaces)[]) {
    for (const theme of ['material', 'normal'] as const) {
      it(`${name} in ${theme}`, async () => {
        expect(shadows(await classes(name, { elevation: 0 }, { theme }))).toEqual(['shadow-none'])
        expect(shadows(await classes(name, { elevation: 5 }, { theme }))).toEqual(['shadow-elevation-5'])
        expect(shadows(await classes(name, { elevation: 5, class: 'shadow-none' }, { theme }))).toEqual(['shadow-none'])

        const [on, off] = name === 'MAlert'
          ? ['border-tone/50', 'border-transparent']
          : ['border-outline-variant', 'border-0']
        const bordered = await classes(name, { bordered: true }, { theme })
        expect(bordered).toEqual(expect.arrayContaining(['border', on]))
        expect(bordered).not.toContain(off)
        expect(await classes(name, { bordered: false }, { theme })).toContain(off)
        expect(await classes(name, {}, {
          theme,
          defaults: {
            [name]: { elevation: 4 },
          },
        })).toContain('shadow-elevation-4')
      })
    }
  }

  it('leaves the theme alone when not set', async () => {
    expect(await classes('MDialog', {})).toContain('shadow-elevation-3')
    expect(await classes('MDialog', {}, { theme: 'normal' })).toContain('border')
  })

  it('casts a shadow from the arrow too', async () => {
    for (const name of ['MPopover', 'MTooltip'] as const) {
      const base = { arrow: true, variant: 'surface' }
      const of = async (props: object) => (await classes(name, {
        ...base,
        ...props,
      })).filter(item => /^(?:shadow|drop)-/.test(item))
      expect(await of({})).toEqual(['drop-elevation-2'])
      expect(await of({ elevation: 5 })).toEqual(['drop-elevation-5'])
      expect(await of({ elevation: 0 })).toEqual(['shadow-none'])
      expect(await of({ elevation: 5, class: 'shadow-none' })).toEqual(['shadow-none'])
    }
  })

  it('works with a ring from `class`', async () => {
    expect(await classes('MDialog', { elevation: 0, class: 'ring-2 ring-primary' }))
      .toEqual(expect.arrayContaining(['shadow-none', 'ring-2', 'ring-primary']))
  })

  it('draws no line along the edge of the screen', async () => {
    expect(await classes('MDrawer', { bordered: true })).toEqual(expect.arrayContaining(['border', 'border-y-0', 'border-r-0']))
    expect(await classes('MDrawer', { bordered: true, inset: true })).not.toContain('border-r-0')
  })

  it('goes to each item of a separated accordion', async () => {
    const wrapper = mount(MAccordion, {
      props: { separated: true, elevation: 3, bordered: true },
      slots: {
        default: () => h(MAccordionItem, { value: 'a', title: 'A' }),
      },
      ...withMuz(),
    })
    await settle()
    expect(wrapper.classes()).not.toContain('shadow-elevation-3')
    expect(wrapper.find('[data-variant] [data-state]').classes()).toEqual(expect.arrayContaining(['shadow-elevation-3', 'border']))
  })
})
