import type { SnackbarQueue } from '../components/snackbar/queue'
import { hasInjectionContext, inject } from 'vue'
import { createSnackbarQueue } from '../components/snackbar/queue'
import { MUZ_SNACKBARS } from '../config'

/** Used when a component renders without `createMuz()` installed (tests, quick demos). */
let fallback: SnackbarQueue | undefined

/**
 * Show messages in the app's `MSnackbarHost`:
 *
 *   const snackbar = useSnackbar()
 *   snackbar.success('Saved')
 *
 * Call it in `setup`. Anywhere else use `muz.snackbar`, in Nuxt `useNuxtApp().$muz.snackbar`.
 */
export function useSnackbar(): SnackbarQueue {
  if (!hasInjectionContext())
    throw new Error('useSnackbar() only works in setup. Elsewhere, use `snackbar` of what createMuz() returned.')
  return inject(MUZ_SNACKBARS, undefined) ?? (fallback ??= createSnackbarQueue())
}
