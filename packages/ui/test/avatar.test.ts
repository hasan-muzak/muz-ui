import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MAvatar, MAvatarGroup, MChip, MList, MListItem, MTag } from '../src/runtime'
import { colorOf, initialsOf } from '../src/runtime/utils/person'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function avatar(props: object = {}, slots: object = {}, options: object = {}) {
  return mount(MAvatar, {
    ...withMuz(options),
    props,
    slots,
  })
}

describe('a name', () => {
  it('has initials', () => {
    const of = (name: string, locale = 'en') => initialsOf(name, locale).join('')
    expect(of('Ada Lovelace')).toBe('AL')
    expect(of('  Ada  King   Lovelace ')).toBe('AL')
    expect(of('Ada')).toBe('A')
    expect(of('ada@example.com')).toBe('A')
    expect(of('(Ada) "Lovelace"')).toBe('AL')
    expect(of('Émile Roux')).toBe('ÉR')
    expect(of('ilker ışık', 'tr')).toBe('İI')
    expect(of('王小明')).toBe('王')
    expect(of('👩‍🚀')).toBe('')
    expect(of('')).toBe('')
  })

  it('has a colour', () => {
    expect(colorOf('Ada')).toBe(colorOf(' ada '))
    // Its hash is larger than half of what fits in 32 bits.
    expect(colorOf('Elif Kaya')).toBeTypeOf('string')
    const names = Array.from({ length: 600 }, (_, index) => `Person ${index}`)
    const counts = new Map<string, number>()
    for (const name of names)
      counts.set(colorOf(name), (counts.get(colorOf(name)) ?? 0) + 1)
    expect(counts.size).toBe(5)
    expect(Math.min(...counts.values())).toBeGreaterThan(50)
    expect(counts.has('error')).toBe(false)
  })
})

describe('mAvatar', () => {
  it('shows the picture, the initials or the icon', () => {
    expect(avatar({ src: '/a.jpg', name: 'Ada Lovelace' }).find('img').attributes()).toMatchObject({ src: '/a.jpg', alt: 'Ada Lovelace' })
    const letters = avatar({ name: 'Ada Lovelace' })
    expect(letters.text()).toBe('AL')
    expect(letters.find('[role=img]').attributes('aria-label')).toBe('Ada Lovelace')
    const icon = avatar({ src: null, name: null })
    expect(icon.text()).toBe('person')
    expect(icon.find('[aria-hidden=true]').exists()).toBe(true)
  })

  it('works in both themes', () => {
    for (const theme of ['material', 'normal'])
      expect(avatar({ name: 'A', color: 'success', variant: 'filled' }, {}, { theme }).classes()).toContain('tone-success')
  })

  it('falls back when the picture fails, until there is another', async () => {
    const wrapper = avatar({ src: '/broken.jpg', name: 'Ada' })
    await wrapper.find('img').trigger('error')
    expect(wrapper.find('img').exists()).toBe(false)
    expect(wrapper.text()).toBe('A')
    await wrapper.setProps({ src: '/good.jpg' })
    expect(wrapper.find('img').attributes('src')).toBe('/good.jpg')
  })

  it('notices a picture that failed before hydration', async () => {
    const app = {
      render: () => h(MAvatar, { src: '/broken.jpg', name: 'Ada' }),
    }
    const server = createSSRApp(app)
    server.use(createMuz())
    const root = document.createElement('div')
    root.innerHTML = await renderToString(server)
    const img = root.querySelector('img')!
    Object.defineProperties(img, {
      complete: { value: true },
      naturalWidth: { value: 0 },
      decode: {
        value: () => Promise.reject(new Error('broken')),
      },
    })
    const client = createSSRApp(app)
    client.use(createMuz({ syncRoot: false }))
    client.mount(root)
    await settle()
    expect(root.textContent).toBe('A')
    client.unmount()
  })

  it('is not read when the name is beside it', () => {
    const wrapper = avatar({ name: 'Ada', alt: '' })
    expect(wrapper.find('[role=img]').exists()).toBe(false)
    expect(wrapper.find('[aria-hidden=true]').text()).toBe('A')
  })

  it('can be a button or a link', () => {
    expect(avatar({ as: 'button', name: 'Ada' }).attributes('type')).toBe('button')
    const link = avatar({ href: '/ada', name: 'Ada' })
    expect(link.element.tagName).toBe('A')
    expect(link.attributes('href')).toBe('/ada')
    expect(avatar().element.tagName).toBe('SPAN')
  })

  it('has a size in pixels', () => {
    expect(avatar({ size: 72 }).attributes('style')).toContain('--mz-avatar: 4.5rem')
    expect(avatar({ fontSize: 10 }).attributes('style')).toContain('--mz-avatar-font: 0.625rem')
    expect(avatar({ fontSize: '1rem' }).attributes('style')).toContain('--mz-avatar-font: 1rem')
    expect(avatar({ size: 'lg' }).classes()).toContain('[--mz-avatar:2.5rem]')
    expect(avatar({ class: 'size-16' }).classes()).not.toContain('size-(--mz-avatar)')
  })

  it('has a status with a meaning', () => {
    const wrapper = avatar({ status: 'success', statusLabel: 'Online' })
    expect(wrapper.find('[aria-label=Online]').classes()).toContain('tone-success')
  })

  it('takes defaults and turns animations off', () => {
    const wrapper = avatar({ name: 'Ada', disableAnimation: true }, {}, {
      defaults: {
        MAvatar: { color: 'warning' },
      },
    })
    expect(wrapper.classes()).toContain('tone-warning')
    expect(wrapper.attributes('data-mz-motion')).toBe('none')
  })
})

describe('mAvatarGroup', () => {
  const people = ['Ada', 'Berk', 'Chloé', 'Deniz'].map(name => ({ name }))
  const group = (props: object = {}, slots: object = {}) => mount(MAvatarGroup, {
    ...withMuz(),
    props: { avatars: people, ...props },
    slots,
  })

  it('shows all, in its own look', () => {
    const wrapper = group({ size: 'lg', color: 'info' })
    expect(wrapper.findAll('[role=img]').map(el => el.attributes('aria-label'))).toEqual(['Ada', 'Berk', 'Chloé', 'Deniz'])
    expect(wrapper.findAllComponents(MAvatar).every(el => el.classes().includes('[--mz-avatar:2.5rem]') && el.classes().includes('tone-info'))).toBe(true)
  })

  it('has the rest in a popover', async () => {
    const wrapper = group({ max: 2 })
    expect(wrapper.findAll('[role=img]')).toHaveLength(2)
    const more = wrapper.find('button')
    expect(more.text()).toContain('2 more')
    await more.trigger('click')
    await settle()
    expect([
      ...document.querySelectorAll('[role=dialog] li'),
    ].map(el => el.textContent)).toEqual(['CChloé', 'DDeniz'])
  })

  it('counts those it does not have', () => {
    const wrapper = group({ total: 4251 })
    expect(wrapper.find('button').exists()).toBe(false)
    expect(wrapper.text()).toContain('+4.2K')
    expect(wrapper.text()).toContain('4,247 more')
    expect(group({ total: 2 }).text()).not.toContain('+')
  })

  it('takes avatars in the slot', () => {
    const wrapper = group({ avatars: undefined, size: 'xl' }, {
      default: () => [
        h(MAvatar, { name: 'Ada' }),
        h(MAvatar, { name: 'Berk', size: 'sm' }),
      ],
    })
    expect(wrapper.findAllComponents(MAvatar).map(el => el.classes().find(name => name.startsWith('[--mz-avatar:')))).toEqual(['[--mz-avatar:3.5rem]', '[--mz-avatar:1.5rem]'])
  })
})

describe('an avatar in something else', () => {
  it('takes the initials from its text', async () => {
    const tag = mount(MTag, {
      ...withMuz(),
      props: { label: 'Ada', avatar: '/broken.jpg' },
    })
    expect(tag.find('img').attributes('alt')).toBe('')
    await tag.find('img').trigger('error')
    expect(tag.find('[data-content=letters]').text()).toBe('A')
    const chip = mount(MChip, {
      ...withMuz(),
      props: {
        label: 'Ada',
        avatar: { name: 'Ada Lovelace', value: 7 },
      },
    })
    expect(chip.find('[data-content=letters]').text()).toBe('AL')
    const list = mount(() => h(MList, () => h(MListItem, {
      title: 'Ada',
      avatar: { href: '/x', color: 'info' },
    })), withMuz())
    expect(list.find('[data-content=letters]').classes()).toContain('tone-info')
    expect(list.find('a').exists()).toBe(false)
  })
})
