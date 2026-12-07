import type { App, ComputedRef, EffectScope, Reactive, Ref } from 'vue'
import type { SnackbarQueue } from './components/snackbar/queue'
import type { ColorSchemeController, IconConfig, MuzConfig, MuzContext, MuzStorage, ResolvedScheme, SchemePreference } from './config'
import type { ThemeDefinition } from './utils/themes'
import type { CssVars } from './utils/tokens'
import { useColorMode } from '@vueuse/core'
import { computed, effectScope, reactive, ref, watchEffect } from 'vue'
import { createSnackbarQueue } from './components/snackbar/queue'
import { DEFAULT_ICONS, DEFAULT_STORAGE_KEY, MUZ_CONFIG, MUZ_CONTEXT, MUZ_SCHEME, MUZ_SNACKBARS, MUZ_STORAGE } from './config'
import { registerTheme, themeRipple } from './utils/themes'
import { iconVars, tokensToVars } from './utils/tokens'

export interface MuzPluginOptions extends MuzConfig {
  /**
   * Keep `data-mz-*` attributes and token overrides on `<html>` in sync from
   * the client. Turn off when a head manager renders them instead (the Nuxt
   * module does, so they are present in server-rendered HTML).
   * @default true
   */
  syncRoot?: boolean
  /**
   * Where a visitor's choices are kept, such as a folded sidebar. `localStorage` by default;
   * the Nuxt module uses cookies, so the server renders them. Server rendering without Nuxt
   * needs cookies too, or the first render differs.
   */
  storage?: MuzStorage
  /**
   * Add-on themes to make available, such as `fabTheme` from `@badelellc/ui/themes/fab`. The Nuxt
   * module registers the ones named in `themes` by itself.
   *
   *   createMuz({ theme: 'fab', addons: [fabTheme] })
   */
  addons?: ThemeDefinition[]
}

/** `localStorage`, and nothing where there is none, such as on a server or in a private window that refuses it. */
export function localStorageAdapter(): MuzStorage {
  return {
    get: (key) => {
      try {
        return globalThis.localStorage?.getItem(key) ?? undefined
      }
      catch {
        return undefined
      }
    },
    set: (key, value) => {
      try {
        value === undefined
          ? globalThis.localStorage?.removeItem(key)
          : globalThis.localStorage?.setItem(key, value)
      }
      catch {}
    },
  }
}

export interface RootAttrs {
  'data-mz-theme': string
  'data-mz-shape': string
  /** Present only while animations are turned off. */
  'data-mz-motion'?: 'none'
}

export interface Muz {
  install: (app: App) => void
  /** Live, mutable settings: `muz.config.theme = 'normal'`. */
  config: Reactive<MuzConfig>
  context: MuzContext
  scheme: ColorSchemeController
  /** Show messages from outside components: `muz.snackbar.error('Offline')`. In components, `useSnackbar()`. */
  snackbar: SnackbarQueue
  /** Attributes the document root must carry. */
  rootAttrs: ComputedRef<RootAttrs>
  /** Custom properties the document root must carry. */
  rootVars: ComputedRef<CssVars>
  storage: MuzStorage
  /** Stops watchers. Only needed when creating instances outside an app. */
  dispose: () => void
}

function createColorScheme(config: Reactive<MuzConfig>, settled: Ref<boolean>): ColorSchemeController {
  // VueUse owns persistence, OS preference tracking and the class on <html>.
  const mode = useColorMode<SchemePreference>({
    storageKey: config.storageKey ?? DEFAULT_STORAGE_KEY,
    initialValue: config.scheme ?? 'auto',
    disableTransition: true,
  })

  // The server cannot know the visitor's stored choice or OS setting. Until the
  // app has hydrated, report what the server rendered with (the configured
  // default) so markup that depends on the scheme, such as a toggle's icon,
  // matches. The page itself is already correct: colours come from CSS.
  const preference = computed<SchemePreference>({
    get: () => (settled.value
      ? mode.store.value as SchemePreference
      : config.scheme ?? 'auto'),
    set: (value) => { mode.store.value = value },
  })
  const resolved = computed<ResolvedScheme>(() => {
    const value = settled.value ? mode.state.value : config.scheme
    return value === 'dark'
      ? 'dark'
      : 'light'
  })
  const isDark = computed({
    get: () => resolved.value === 'dark',
    set: (dark) => { preference.value = dark ? 'dark' : 'light' },
  })
  return {
    preference,
    resolved,
    isDark,
    toggle: () => { isDark.value = !isDark.value },
  }
}

/**
 * Create the app-level instance.
 *
 *   app.use(createMuz({ theme: 'material', shape: 'rounded' }))
 */
export function createMuz(options: MuzPluginOptions = {}): Muz {
  const { syncRoot = true, storage = localStorageAdapter(), addons = [], ...initial } = options
  for (const addon of addons)
    registerTheme(addon)
  // Detached: lives as long as the app, and is never shared between SSR requests.
  const scope: EffectScope = effectScope(true)

  return scope.run(() => {
    const config = reactive<MuzConfig>({ ...initial })

    const theme = computed(() => config.theme ?? 'material')
    const context: MuzContext = {
      theme,
      shape: computed(() => config.shape ?? 'rounded'),
      ripple: computed(() => config.ripple ?? themeRipple(theme.value)),
      disableAnimation: computed(() => config.disableAnimation ?? false),
      locale: computed(() => config.locale ?? 'en'),
      icons: computed<IconConfig>(() => ({
        ...DEFAULT_ICONS,
        ...config.icons,
      })),
      defaults: computed(() => config.defaults ?? {}),
      // The app's own attributes are on `<html>`, which overlays never leave.
      portal: computed(() => ({ layers: [], defaults: config.defaults ?? {} })),
    }

    // False on the server, and on the client while server markup is being hydrated.
    const settled = ref(typeof document !== 'undefined')
    const scheme = createColorScheme(config, settled)

    const rootAttrs = computed<RootAttrs>(() => ({
      'data-mz-theme': context.theme.value,
      'data-mz-shape': context.shape.value,
      'data-mz-motion': context.disableAnimation.value
        ? 'none'
        : undefined,
    }))
    const rootVars = computed<CssVars>(() => ({
      ...iconVars(config.icons),
      ...tokensToVars(config.tokens),
    }))

    if (syncRoot && typeof document !== 'undefined') {
      let applied: string[] = []
      watchEffect(() => {
        const root = document.documentElement
        for (const [name, value] of Object.entries(rootAttrs.value)) {
          value === undefined
            ? root.removeAttribute(name)
            : root.setAttribute(name, value)
        }
        for (const name of applied)
          root.style.removeProperty(name)
        applied = Object.keys(rootVars.value)
        for (const [name, value] of Object.entries(rootVars.value))
          root.style.setProperty(name, value)
      })
    }

    const snackbar = createSnackbarQueue()

    return {
      config,
      context,
      scheme,
      snackbar,
      rootAttrs,
      rootVars,
      storage,
      dispose: () => scope.stop(),
      install(app: App) {
        app.provide(MUZ_CONFIG, config)
        app.provide(MUZ_CONTEXT, context)
        app.provide(MUZ_SCHEME, scheme)
        app.provide(MUZ_SNACKBARS, snackbar)
        app.provide(MUZ_STORAGE, storage)

        if (typeof document === 'undefined')
          return
        const mount = app.mount
        app.mount = (container, ...rest) => {
          const el = typeof container === 'string'
            ? document.querySelector(container)
            : container
          // Server-rendered markup present: hold the real scheme back until hydration is done.
          settled.value = !(el instanceof Element && el.hasChildNodes())
          const instance = mount(container, ...rest)
          settled.value = true
          return instance
        }
      },
    } satisfies Muz
  })!
}
