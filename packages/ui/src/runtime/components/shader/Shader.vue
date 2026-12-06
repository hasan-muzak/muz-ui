<script setup lang="ts">
import type { ShaderRenderer, UniformInput } from './gl'
import type { ShaderProps } from './shader'
import { useDocumentVisibility, useEventListener, useIntersectionObserver, useMediaQuery, useMutationObserver, usePreferredReducedMotion, useRafFn, useResizeObserver } from '@vueuse/core'
import { computed, onBeforeUnmount, onMounted, ref, shallowRef, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLandingTone } from '../../utils/landing'
import { TONE_CLASS } from '../../utils/tone'
import { createRenderer } from './gl'
import { SHADER_PRESETS } from './presets'
import { shaderMaterial } from './shader.material'
import { shaderNormal } from './shader.normal'

const _props = withDefaults(defineProps<ShaderProps>(), {
  preset: 'mesh',
  speed: 1,
  dpr: 2,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** The shader could not be compiled or linked, or WebGL is missing: the compiler's log, or the reason. The fallback stays. */
  error: [message: string]
  /** The first frame is drawn. */
  ready: []
}>()
defineSlots<{
  /** Content over the shader. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MShader')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: shaderMaterial, normal: shaderNormal })
const tone = useLandingTone(() => props.color)
const ui = computed(() => recipe.value({ poster: !!props.poster }))
const part = (name: keyof NonNullable<ShaderProps['ui']>) => props.ui?.[name]

const root = useTemplateRef<HTMLElement>('root')
const canvas = useTemplateRef<HTMLCanvasElement>('canvas')
const probe = useTemplateRef<HTMLElement>('probe')
/** Drawn at least once: the canvas shows. Only set after mounting, so the server and the first render agree. */
const ready = ref(false)
const renderer = shallowRef<ShaderRenderer>()
const fragment = computed(() => props.fragment ?? SHADER_PRESETS[props.preset] ?? SHADER_PRESETS.mesh)

// ── Theme colours, read from the CSS where the shader is ─────────────────────
const colors = ref({
  tone: [0, 0, 0],
  surface: [1, 1, 1],
  onSurface: [0, 0, 0],
  scheme: 0,
})
let parser: CanvasRenderingContext2D | null = null
const parsed = new Map<string, number[]>()
/** Any CSS colour as sRGB from 0 to 1, through a 2D canvas, which knows every syntax the browser does. */
function parseColor(value: string): number[] {
  const known = parsed.get(value)
  if (known)
    return known
  parser ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true })
  if (!parser)
    return [0, 0, 0]
  parser.clearRect(0, 0, 1, 1)
  parser.fillStyle = '#000'
  parser.fillStyle = value
  parser.fillRect(0, 0, 1, 1)
  const [r, g, b] = parser.getImageData(0, 0, 1, 1).data
  const rgb = [r! / 255, g! / 255, b! / 255]
  parsed.set(value, rgb)
  return rgb
}
/** The colour a custom property resolves to here, light-dark() and all. */
function resolve(variable: string): number[] {
  const el = probe.value
  if (!el)
    return [0, 0, 0]
  el.style.color = `var(${variable})`
  return parseColor(getComputedStyle(el).color)
}
function readColors(): void {
  const surface = resolve('--mz-color-surface')
  const luminance = 0.2126 * surface[0]! + 0.7152 * surface[1]! + 0.0722 * surface[2]!
  colors.value = {
    tone: resolve('--mz-tone'),
    surface,
    onSurface: resolve('--mz-color-on-surface'),
    scheme: luminance < 0.5
      ? 1
      : 0,
  }
  probe.value?.style.removeProperty('color')
}

// ── Time, pointer and the loop ────────────────────────────────────────────────
const reducedMotion = usePreferredReducedMotion()
const still = computed(() => animationDisabled.value || reducedMotion.value === 'reduce')
const visibility = useDocumentVisibility()
const inView = ref(true)
const mounted = ref(false)
let time = 0
const mouse = [0.5, 0.5]
const target = [0.5, 0.5]
let size = { width: 0, height: 0, dpr: 1 }

/** A still frame is drawn at this time, where the presets have something to show. */
const STILL_TIME = 6

function uniformValues(): Record<string, UniformInput> {
  const own: Record<string, UniformInput> = {}
  for (const [name, value] of Object.entries(props.uniforms ?? {})) {
    own[name] = typeof value === 'string'
      ? parseColor(value)
      : value
  }
  return {
    u_time: still.value ? STILL_TIME : time,
    u_resolution: [size.width * size.dpr, size.height * size.dpr],
    u_dpr: size.dpr,
    u_mouse: mouse,
    u_scheme: colors.value.scheme,
    u_tone: colors.value.tone,
    u_surface: colors.value.surface,
    u_onSurface: colors.value.onSurface,
    ...own,
  }
}

function draw(): void {
  if (!renderer.value || !size.width || !size.height)
    return
  renderer.value.draw(uniformValues())
  if (!ready.value) {
    ready.value = true
    emit('ready')
  }
}

const running = computed(() => mounted.value && !!renderer.value && !props.paused && !still.value && inView.value && visibility.value === 'visible')
const loop = useRafFn(({ delta }) => {
  time += Math.min(delta, 100) / 1000 * props.speed
  if (props.pointer) {
    const k = Math.min(1, delta * 0.006)
    mouse[0]! += (target[0]! - mouse[0]!) * k
    mouse[1]! += (target[1]! - mouse[1]!) * k
  }
  draw()
}, { immediate: false })
watch(running, (on) => {
  if (on)
    loop.resume()
  else
    loop.pause()
})

/** Draw again now, when nothing else will: a still frame, a paused shader, a change of colour or size. */
function redraw(): void {
  if (!running.value)
    draw()
}

// ── Setting up WebGL ──────────────────────────────────────────────────────────
function warn(message: string): void {
  if ((import.meta as { env?: { DEV?: boolean } }).env?.DEV)
    console.warn(`[@muz/ui] MShader: ${message}`)
}
function setup(): void {
  renderer.value?.dispose()
  renderer.value = undefined
  ready.value = false
  if (!canvas.value)
    return
  const made = createRenderer(canvas.value, fragment.value)
  if (typeof made === 'string') {
    warn(made)
    emit('error', made)
    return
  }
  renderer.value = made
  redraw()
}

function measure(): void {
  const el = root.value
  if (!el || !canvas.value)
    return
  const width = el.clientWidth
  const height = el.clientHeight
  const dpr = Math.min(window.devicePixelRatio || 1, Math.max(0.5, props.dpr))
  size = { width, height, dpr }
  canvas.value.width = Math.max(1, Math.round(width * dpr))
  canvas.value.height = Math.max(1, Math.round(height * dpr))
  redraw()
}

onMounted(() => {
  readColors()
  mounted.value = true
  measure()
  setup()
})
onBeforeUnmount(() => {
  loop.pause()
  renderer.value?.dispose()
  renderer.value = undefined
})

watch(fragment, () => setup())
watch(() => [props.uniforms, props.paused, still.value], () => redraw(), { deep: true })
watch(() => props.dpr, () => measure())

useResizeObserver(root, () => measure())
useIntersectionObserver(root, ([entry]) => {
  inView.value = entry?.isIntersecting ?? true
})
useEventListener(canvas, 'webglcontextlost', (event: Event) => {
  event.preventDefault()
  loop.pause()
  renderer.value = undefined
  ready.value = false
})
useEventListener(canvas, 'webglcontextrestored', () => setup())

useEventListener(() => props.pointer ? window : undefined, 'pointermove', (event: PointerEvent) => {
  const rect = root.value?.getBoundingClientRect()
  if (!rect?.width || !rect.height)
    return
  target[0] = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width))
  target[1] = Math.min(1, Math.max(0, 1 - (event.clientY - rect.top) / rect.height))
  if (still.value) {
    mouse[0] = target[0]
    mouse[1] = target[1]
    redraw()
  }
}, { passive: true })

// A new theme or scheme changes the colours: on <html>, on the provider around, or from the OS.
const { theme } = useMuzContext()
const prefersDark = useMediaQuery('(prefers-color-scheme: dark)')
function recolor(): void {
  readColors()
  redraw()
}
watch([
  theme,
  prefersDark,
  () => tone.value,
], () => requestAnimationFrame(recolor))
const watched = {
  attributes: true,
  attributeFilter: [
    'class',
    'style',
    'data-mz-scheme',
    'data-mz-theme',
  ],
}
useMutationObserver(() => mounted.value ? document.documentElement : undefined, recolor, watched)
useMutationObserver(() => mounted.value
  ? root.value?.parentElement?.closest<HTMLElement>('[data-mz-scheme]') ?? undefined
  : undefined, recolor, watched)
</script>

<template>
  <div
    ref="root"
    :class="ui.root({ class: [TONE_CLASS[tone], part('root'), props.class] })"
    :data-mz-motion="motionAttr"
  >
    <div
      aria-hidden="true"
      :class="ui.fallback({ class: part('fallback') })"
      :style="props.poster ? { backgroundImage: `url(${JSON.stringify(props.poster)})` } : undefined"
    />
    <canvas
      ref="canvas"
      aria-hidden="true"
      :class="ui.canvas({ class: part('canvas') })"
      :data-ready="ready ? '' : undefined"
    />
    <span ref="probe" aria-hidden="true" class="hidden" />
    <div v-if="$slots.default" :class="ui.content({ class: part('content') })">
      <slot />
    </div>
  </div>
</template>
