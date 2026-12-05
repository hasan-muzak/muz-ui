import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { LayoutBreakpoint } from '../../utils/layout'

/** What a layout tells the navigation and the bars inside it. */
export interface AppLayoutContext {
  /** The navigation is folded. Kept for the next visit with `persist`. */
  collapsed: Ref<boolean>
  /** The drawer is open, on a small screen. */
  drawer: Ref<boolean>
  breakpoint: ComputedRef<LayoutBreakpoint>
  /** It has a navigation, so a bar on a small screen needs a button to open it. */
  hasNavigation: boolean
  /** The header is across the navigation too: its menu button folds the navigation, which has no button of its own. */
  barToggles: ComputedRef<boolean>
  /** In the drawer, where the navigation does not fold and a choice closes the drawer. */
  inDrawer: boolean
  menuLabel: ComputedRef<string>
}

/** `null` where a part answers for itself, such as the rail of a sidebar, whose sections do not close a drawer. */
export const APP_LAYOUT: InjectionKey<AppLayoutContext | null> = Symbol('muz.appLayout')
