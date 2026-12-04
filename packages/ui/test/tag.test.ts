import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h, ref } from 'vue'
import { MBadge, MTag, MTagGroup } from '../src/runtime'
import { button, settle, withMuz as withPlugin } from './overlay-utils'

enableAutoUnmount(afterEach)

/** Test utils replaces transitions by stubs, and with them the list element. */
function withMuz(options = {}) {
  const { attachTo, global } = withPlugin(options)
  return {
    attachTo,
    global: {
      ...global,
      stubs: { TransitionGroup: false },
    },
  }
}

const key = (el: Element, name: string) => el.dispatchEvent(new KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }))
function removers() {
  return [
    ...document.querySelectorAll<HTMLButtonElement>('[data-mz-remove]'),
  ]
}

describe('mTag', () => {
  it('is text, in both themes, neutral by default', () => {
    for (const theme of ['material', 'normal'] as const) {
      const wrapper = mount(MTag, {
        props: { label: 'Design' },
        ...withMuz({ theme }),
      })
      expect(wrapper.text()).toBe('Design')
      expect(wrapper.classes()).toContain('tone-neutral')
      expect(wrapper.find('button, a').exists()).toBe(false)
    }
  })

  it('reads a name and a value as one', () => {
    const wrapper = mount(MTag, {
      props: { name: 'env', label: 'production' },
      ...withMuz(),
    })
    expect(wrapper.element.textContent!.replace(/\s+/g, ' ').trim()).toBe('env: production')
  })

  it('takes any colour for its dot', () => {
    const dot = (props: object) => mount(MTag, {
      props,
      ...withMuz(),
    }).find<HTMLElement>('.bg-tone')
    expect(dot({ dot: true }).attributes('style')).toBeUndefined()
    expect(dot({ dot: 'rgb(1, 2, 3)' }).element.style.backgroundColor).toBe('rgb(1, 2, 3)')
    expect(dot({}).exists()).toBe(false)
  })

  it('can be a link or a button, which get the attributes', () => {
    const link = mount(MTag, {
      props: { label: 'x', href: '/x' },
      attrs: { 'data-a': '1', 'style': 'margin: 1px' },
      ...withMuz(),
    })
    expect(link.find('a').attributes()).toMatchObject({ 'href': '/x', 'data-a': '1' })
    expect(link.find('a').attributes('style')).toBeUndefined()
    expect((link.element as HTMLElement).style.margin).toBe('1px')
    const pressed = vi.fn()
    const pressable = mount(MTag, {
      props: { label: 'x', as: 'button' },
      attrs: { onClick: pressed },
      ...withMuz(),
    })
    pressable.find('button').element.click()
    expect(pressed).toHaveBeenCalledOnce()
  })

  it('asks to be removed, by button and by key, and names the button', async () => {
    const outside = vi.fn()
    const wrapper = mount(MTag, {
      props: { label: 'Design', removable: true, href: '/x' },
      ...withMuz(),
    })
    wrapper.element.parentElement!.addEventListener('click', outside)
    const remove = wrapper.find('[data-mz-remove]')
    const named = remove.attributes('aria-labelledby')!.split(' ').map(id => document.getElementById(id)!)
    expect(named[0]).toBe(remove.element)
    expect(remove.attributes('aria-label')).toBe('Remove')
    expect(named[1]!.textContent).toBe('Design')
    await remove.trigger('click')
    key(wrapper.find('a').element, 'Delete')
    key(remove.element, 'Backspace')
    key(remove.element, 'a')
    expect(wrapper.emitted('remove')).toHaveLength(3)
    expect(outside).not.toHaveBeenCalled()
  })

  it('is not removed while disabled or loading', async () => {
    const wrapper = mount(MTag, {
      props: { label: 'x', removable: true, loading: true },
      ...withMuz(),
    })
    const remove = wrapper.find<HTMLButtonElement>('[data-mz-remove]')
    // Not `disabled`, which would lose focus.
    expect(remove.element.disabled).toBe(false)
    expect(remove.find('[data-mz-spinner]').exists()).toBe(true)
    await remove.trigger('click')
    key(remove.element, 'Delete')
    await wrapper.setProps({ loading: false, disabled: true })
    expect(remove.element.disabled).toBe(true)
    key(remove.element, 'Delete')
    expect(wrapper.emitted('remove')).toBeUndefined()
  })
})

describe('mTagGroup', () => {
  function group(props: object, initial: any[]) {
    const tags = ref(initial)
    mount({
      render: () => h(MTagGroup, {
        'tags': tags.value,
        'onUpdate:tags': (value: any[]) => {
          tags.value = value
        },
        ...props,
      }),
    }, withMuz())
    return tags
  }

  it('is a list and hands its look down', () => {
    mount(MTagGroup, {
      props: {
        'tags': [
          'a',
          { label: 'b', color: 'error' },
        ],
        'color': 'info',
        'size': 'sm',
        'aria-label': 'Labels',
      } as any,
      ...withMuz(),
    })
    const list = document.querySelector('ul')!
    expect(list.getAttribute('aria-label')).toBe('Labels')
    const [a, b] = [
      ...list.querySelectorAll('li > span'),
    ]
    expect(a!.classList).toContain('tone-info')
    expect(b!.classList).toContain('tone-error')
    expect(a!.classList).toContain('h-5')
    expect(document.querySelector('[data-mz-remove]')).toBeNull()
  })

  it('takes one out, even of two that are equal, and moves focus on', async () => {
    const tags = group({ removable: true, disableAnimation: true }, [
      'a',
      { label: 'b', value: 1 },
      { label: 'b', value: 2 },
    ])
    removers()[1]!.focus()
    removers()[1]!.click()
    await settle()
    expect(tags.value).toEqual([
      'a',
      { label: 'b', value: 2 },
    ])
    expect(document.activeElement).toBe(removers()[1])
    // The last one: focus goes to the one before.
    removers()[1]!.click()
    await settle()
    expect(document.activeElement).toBe(removers()[0])
  })

  it('leaves the list alone without `v-model:tags`', async () => {
    const wrapper = mount(MTagGroup, {
      props: {
        tags: ['a', 'b'],
        removable: true,
      },
      ...withMuz(),
    })
    removers()[0]!.click()
    await settle()
    expect(wrapper.emitted('remove')).toEqual([
      ['a', 0],
    ])
    expect(removers()).toHaveLength(2)
  })

  it('puts what is over `max` in a popover', async () => {
    const tags = group({ max: 2, removable: true, disableAnimation: true }, ['a', 'b', 'c', 'd'])
    expect(document.querySelectorAll('ul > li')).toHaveLength(3)
    const more = button('+2\u00A0more')
    expect(more).toBeTruthy()
    more.click()
    await settle()
    const inside = [
      ...document.querySelectorAll<HTMLElement>('[role=dialog] li'),
    ]
    expect(inside.map(el => el.textContent!.replace('close', ''))).toEqual(['c', 'd'])
    inside[1]!.querySelector<HTMLElement>('[data-mz-remove]')!.click()
    await settle()
    expect(tags.value).toEqual(['a', 'b', 'c'])
  })
})

describe('mBadge', () => {
  it('can be neutral too', () => {
    expect(mount(MBadge, {
      props: { color: 'neutral', label: 'Draft' },
      ...withMuz(),
    }).classes()).toContain('tone-neutral')
  })
})
