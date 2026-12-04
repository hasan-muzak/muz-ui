import type { ComputedRef, InjectionKey } from 'vue'
import type { TabsMount, TabsProps, TabValue } from './tabs'
import type { tabsMaterial } from './tabs.material'
import { inject } from 'vue'

/** What a tab and a panel learn from the tabs they are in. */
export interface TabsContext {
  props: TabsProps
  ui: ComputedRef<ReturnType<typeof tabsMaterial>>
  still: ComputedRef<boolean>
  nav: ComputedRef<boolean>
  selected: ComputedRef<TabValue | undefined>
  mount: ComputedRef<TabsMount>
  /** A tab is there. The first is selected when nothing else is. */
  offer: (value: TabValue) => void
}
export const TABS: InjectionKey<TabsContext> = Symbol('muz.tabs')

export function useTabs(name: string): TabsContext {
  const tabs = inject(TABS, undefined)
  if (!tabs)
    throw new Error(`${name} must be used inside MTabs.`)
  return tabs
}
