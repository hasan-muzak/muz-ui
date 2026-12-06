import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MHero, MLandingFrame, MShader, SHADER_HEADER, SHADER_PRESETS } from '../src/runtime'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('mShader', () => {
  it('exports its presets, each a fragment shader with the shared uniforms', () => {
    expect(Object.keys(SHADER_PRESETS).sort()).toEqual([
      'aurora',
      'dots',
      'grain',
      'halftone',
      'lines',
      'mesh',
      'plasma',
    ])
    for (const [name, source] of Object.entries(SHADER_PRESETS)) {
      expect(source.startsWith(SHADER_HEADER), name).toBe(true)
      expect(source, name).toContain('void main()')
      expect(source, name).toContain('gl_FragColor')
    }
    for (const uniform of [
      'u_time',
      'u_resolution',
      'u_mouse',
      'u_scheme',
      'u_tone',
      'u_surface',
      'u_onSurface',
    ])
      expect(SHADER_HEADER).toContain(uniform)
  })

  it('shows the fallback and a hidden canvas, and falls back without WebGL', async () => {
    const wrapper = mount(MShader, {
      props: { preset: 'aurora', color: 'info' },
      slots: {
        default: () => 'Over it',
      },
      ...withMuz(),
    })
    await nextTick()
    // jsdom has no WebGL: the canvas never gets ready and the fallback stays.
    expect(wrapper.emitted('error')?.[0]?.[0]).toMatch(/WebGL/)
    expect(wrapper.get('canvas').attributes('data-ready')).toBeUndefined()
    expect(wrapper.get('canvas').classes()).toContain('opacity-0')
    expect(wrapper.get('[aria-hidden="true"]').classes().join(' ')).toContain('bg-[radial-gradient(')
    expect(wrapper.classes()).toContain('tone-info')
    expect(wrapper.text()).toBe('Over it')
  })

  it('shows a poster instead of the gradient', () => {
    const wrapper = mount(MShader, {
      props: { poster: '/still.jpg' },
      ...withMuz(),
    })
    const fallback = wrapper.get('[aria-hidden="true"]')
    expect(fallback.classes()).toContain('bg-none')
    expect(fallback.attributes('style')).toContain('url("/still.jpg")')
  })

  it('binds the motion setting it is given', () => {
    const wrapper = mount(MShader, {
      props: { disableAnimation: true },
      ...withMuz(),
    })
    expect(wrapper.attributes('data-mz-motion')).toBe('none')
  })
})

describe('mHero with a shader', () => {
  it('puts the shader behind, with a fade, between the rails in lined', () => {
    const wrapper = mount(() => h(MLandingFrame, null, () => h(MHero, { title: 'Ship', shader: 'mesh' })), withMuz())
    const canvas = wrapper.get('canvas')
    const background = canvas.element.closest('section')!.firstElementChild!
    expect(background.contains(canvas.element)).toBe(true)
    expect(background.className).toContain('max-w-[calc(var(--mz-page-width)_+_2px)]')
    expect(wrapper.find('.bg-\\[radial-gradient\\(60\\%_60\\%_at_50\\%_42\\%\\,color-mix\\(in_srgb\\,var\\(--mz-color-background\\)_82\\%\\,transparent\\)\\,transparent\\)\\]').exists()).toBe(true)
  })

  it('spans the window in other looks, takes a fragment of its own and a tint', () => {
    const wrapper = mount(() => h(MLandingFrame, { look: 'contrast' }, () => h(MHero, {
      title: 'Ship',
      shader: { fragment: `${SHADER_HEADER}void main() { gl_FragColor = vec4(u_tone, 1.0); }` },
      scrim: 'tint',
    })), withMuz())
    const background = wrapper.get('canvas').element.closest('section')!.firstElementChild!
    expect(background.className).not.toContain('max-w-[calc(var(--mz-page-width)_+_2px)]')
    expect(wrapper.find('.bg-background\\/60').exists()).toBe(true)
    expect(wrapper.find('[data-mz-scheme="dark"]').exists()).toBe(true)
  })
})

describe('mHero title', () => {
  it('keeps its line height when the split layout makes it smaller', () => {
    for (const size of ['lg', 'xl'] as const) {
      const wrapper = mount(() => h(MHero, { title: 'Ship', layout: 'split', size }), withMuz())
      expect(wrapper.get('h1').classes().some(name => name.startsWith('leading-[')), size).toBe(true)
    }
  })
})

describe('mShader on the server', () => {
  it('renders the fallback and hydrates without a mismatch', async () => {
    const App = {
      render: () => h(MLandingFrame, null, () => [
        h(MHero, {
          title: 'Ship',
          shader: 'aurora',
          shaderProps: { pointer: true },
        }),
        h(MShader, { preset: 'dots', class: 'h-40' }, () => 'Text'),
      ]),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const html = await renderToString(server)
    expect(html).not.toContain('data-ready=')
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
    // The canvas is sized after mounting; the rest is as the server sent it.
    expect(container.innerHTML.replaceAll(' width="1" height="1"', '')).toBe(html)
  })
})
