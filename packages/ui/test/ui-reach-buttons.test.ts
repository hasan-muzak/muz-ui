import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { h } from 'vue'
import { MButton, MChip, MChipGroup, MCopyButton, MDivider, MFab, MFabMenu, MKbd, MProgressBar, MProgressCircle, MRipple, MSkeleton, MTag, MTagGroup } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

/** Every element that carries `cls`. */
function all(root: Element, cls: string) {
  return [
    ...root.querySelectorAll(`.${cls}`),
  ]
}
const wave = withMuz({ ripple: 'wave' })

describe('ui reaches the parts of buttons and small parts', () => {
  it('button: ripple, wave, spinner and each icon on its own', () => {
    const plain = mount(MButton, {
      props: {
        icon: 'add',
        trailingIcon: 'arrow_forward',
        ui: {
          ripple: 'z-ripple',
          rippleWave: 'z-wave',
          leadingIcon: 'z-lead',
          trailingIcon: 'z-trail',
          icon: 'z-icon',
        },
      },
      slots: { default: 'Go' },
      ...wave,
    })
    const el = plain.element
    expect(all(el, 'z-ripple').map(node => node.hasAttribute('data-mz-ripple'))).toEqual([true])
    expect(all(el, 'z-wave')).toHaveLength(1)
    expect(all(el, 'z-wave')[0]!.parentElement!.classList).toContain('z-ripple')
    expect(all(el, 'z-icon')).toHaveLength(2)
    expect(all(el, 'z-lead').map(node => node.textContent)).toEqual(['add'])
    expect(all(el, 'z-trail').map(node => node.textContent)).toEqual(['arrow_forward'])

    const busy = mount(MButton, {
      props: {
        loading: true,
        ui: { spinnerArc: 'z-arc', spinner: 'z-spinner' },
      },
      slots: { default: 'Saving' },
      ...wave,
    })
    expect(all(busy.element, 'z-spinner').map(node => node.tagName.toLowerCase())).toEqual(['svg'])
    expect(all(busy.element, 'z-arc').map(node => node.tagName.toLowerCase())).toEqual(['circle'])
  })

  it('a user class on the ripple replaces its own conflicting one', () => {
    const wrapper = mount(MRipple, {
      props: {
        mode: 'wave',
        ui: { root: 'overflow-visible' },
      },
      ...wave,
    })
    expect(wrapper.classes()).toContain('overflow-visible')
    expect(wrapper.classes()).not.toContain('overflow-hidden')
  })

  it('copy button: the button\'s parts, and its root only once', () => {
    const wrapper = mount(MCopyButton, {
      props: {
        value: 'x',
        ui: { button: 'z-button', buttonIcon: 'z-icon', buttonRipple: 'z-ripple' },
      },
      ...wave,
      attachTo: document.body,
    })
    const el = wrapper.element
    expect(all(el, 'z-button').map(node => node.tagName)).toEqual(['BUTTON'])
    expect(all(el, 'z-icon').map(node => node.textContent)).toEqual(['content_copy'])
    expect(all(el, 'z-ripple')).toHaveLength(1)
  })

  it('chip group: chip parts reach option chips and slot chips, an option\'s own wins', () => {
    const options = mount(MChipGroup, {
      props: {
        options: [
          { value: 'a', label: 'A' },
          {
            value: 'b',
            label: 'B',
            ui: { label: 'text-lg' },
          },
        ],
        ui: { chipLabel: 'text-sm z-label' },
      },
      ...withMuz(),
    })
    const labels = all(options.element, 'z-label')
    expect(labels.map(node => node.textContent)).toEqual(['A', 'B'])
    expect(labels[1]!.classList).toContain('text-lg')
    expect(labels[1]!.classList).not.toContain('text-sm')

    const slotted = mount(MChipGroup, {
      props: {
        ui: { chipLabel: 'z-label', chipRemoveIcon: 'z-x' },
      },
      slots: {
        default: () => [
          h(MChip, { value: 'a', label: 'A', removable: true }),
        ],
      },
      ...withMuz(),
    })
    expect(all(slotted.element, 'z-label').map(node => node.textContent)).toEqual(['A'])
    expect(all(slotted.element, 'z-x').map(node => node.textContent)).toEqual(['close'])
  })

  it('chip: avatar, check and remove button parts', () => {
    const wrapper = mount(MChip, {
      props: {
        label: 'Ada',
        avatar: 'Ada Lovelace',
        removable: true,
        ui: { avatar: 'z-avatar', remove: 'z-remove', removeIcon: 'z-x' },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-avatar')).toHaveLength(1)
    expect(all(el, 'z-remove').map(node => node.tagName)).toEqual(['BUTTON'])
    expect(all(el, 'z-x').map(node => node.textContent)).toEqual(['close'])
  })

  it('tag group: tag parts, the count tag, and the places in the list', () => {
    const wrapper = mount(MTagGroup, {
      props: {
        tags: ['a', 'b', 'c', 'd'],
        max: 2,
        ui: {
          tagLabel: 'z-label',
          item: 'z-item',
          countItem: 'z-count',
          more: 'z-more',
          moreLabel: 'z-more-label',
        },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-item').map(node => node.tagName)).toEqual(['LI', 'LI'])
    expect(all(el, 'z-count').map(node => node.tagName)).toEqual(['LI'])
    expect(all(el, 'z-more')).toHaveLength(1)
    // The count tag is a tag of the group too: it takes the `tag*` parts, then its own `more*` ones.
    expect(all(el, 'z-more-label')).toHaveLength(1)
    expect(all(el, 'z-more-label')[0]!.classList).toContain('z-label')
    expect(all(el, 'z-label').map(node => node.textContent?.replace(/\s+/g, ' ').trim())).toEqual(['a', 'b', '+2 more'])
  })

  it('tag: text, avatar and remove parts', () => {
    const wrapper = mount(MTag, {
      props: {
        label: 'Ada',
        name: 'by',
        avatar: 'Ada Lovelace',
        removable: true,
        ui: { text: 'z-text', avatar: 'z-avatar', removeIcon: 'z-x' },
      },
      ...withMuz(),
    })
    const el = wrapper.element
    expect(all(el, 'z-text')).toHaveLength(1)
    expect(all(el, 'z-avatar')).toHaveLength(1)
    expect(all(el, 'z-x').map(node => node.textContent)).toEqual(['close'])
  })

  it('fab and fab menu: label parts, and the trigger\'s parts', () => {
    const fab = mount(MFab, {
      props: {
        icon: 'edit',
        label: 'Compose',
        ui: { labelClip: 'z-clip', labelText: 'z-text' },
      },
      ...withMuz(),
    })
    expect(all(fab.element, 'z-clip')).toHaveLength(1)
    expect(all(fab.element, 'z-text').map(node => node.textContent)).toEqual(['Compose'])
    fab.unmount()

    const menu = mount(MFabMenu, {
      props: {
        label: 'New',
        items: [
          { label: 'A' },
        ],
        ui: {
          trigger: 'z-trigger',
          triggerLabelText: 'z-text',
          openIcon: 'z-open',
          closeIcon: 'z-close',
          icons: 'z-icons',
        },
      },
      ...withMuz(),
      attachTo: document.body,
    })
    const el = menu.element.parentElement!
    expect(all(el, 'z-trigger')).toHaveLength(1)
    expect(all(el, 'z-text').map(node => node.textContent)).toEqual(['New'])
    expect(all(el, 'z-icons')).toHaveLength(1)
    expect(all(el, 'z-open').map(node => node.textContent)).toEqual(['add'])
    expect(all(el, 'z-close').map(node => node.textContent)).toEqual(['close'])
  })

  it('kbd: the symbol and the name of a key', () => {
    const wrapper = mount(MKbd, {
      props: {
        keys: 'escape+a',
        ui: { text: 'z-text', name: 'z-name' },
      },
      ...withMuz(),
    })
    expect(all(wrapper.element, 'z-name').map(node => node.textContent?.trim())).toEqual(['Escape', 'A'])
    expect(all(wrapper.element, 'z-text').map(node => node.textContent)).toEqual(['Esc'])
  })

  it('progress, skeleton and divider parts', () => {
    const bar = mount(MProgressBar, {
      props: {
        value: 50,
        ui: { mover: 'z-mover', rest: 'z-rest', stop: 'z-stop' },
      },
      ...withMuz(),
    })
    for (const cls of ['z-mover', 'z-rest', 'z-stop'])
      expect(all(bar.element, cls)).toHaveLength(1)
    const running = mount(MProgressBar, {
      props: {
        ui: { longBar: 'z-long', shortBar: 'z-short', bar: 'z-bar' },
      },
      ...withMuz(),
    })
    expect(all(running.element, 'z-long')).toHaveLength(1)
    expect(all(running.element, 'z-short')).toHaveLength(1)
    expect(all(running.element, 'z-bar')).toHaveLength(2)

    const still = mount(MProgressCircle, {
      props: {
        disableAnimation: true,
        ui: { icon: 'z-icon', svg: 'z-svg' },
      },
      ...withMuz(),
    })
    expect(all(still.element, 'z-icon').map(node => node.textContent)).toEqual(['hourglass_top'])
    expect(all(still.element, 'z-svg')).toHaveLength(1)

    const skeleton = mount(MSkeleton, {
      props: {
        ui: { content: 'z-content', bar: 'z-bar' },
      },
      slots: { default: 'Text' },
      ...withMuz(),
    })
    expect(all(skeleton.element, 'z-content').map(node => node.textContent)).toEqual(['Text'])

    expect(mount(MDivider, {
      props: {
        label: 'or',
        ui: { label: 'z-label' },
      },
      ...withMuz(),
    }).find('.z-label').text()).toBe('or')
  })
})
