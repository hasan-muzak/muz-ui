import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { ListEntry, ListLookProps, ListValue } from './list'
import { getCurrentInstance, inject, provide } from 'vue'

/** What a row learns from the list or menu it is in. */
export interface ListContext {
  kind: 'list' | 'menu'
  look: ComputedRef<ListLookProps & { variant: NonNullable<ListLookProps['variant']> }>
  still: ComputedRef<boolean>
  rail: ComputedRef<boolean>
  guides: ComputedRef<boolean>
  navigation: ComputedRef<boolean>
  /** Values of the items that show what is inside them, when the list was given them. */
  opened?: Ref<ListValue[] | undefined>
  /** Of a menu: how its submenus look, and what a choice does to it. */
  menu?: {
    root: ComputedRef<string>
    viewport: ComputedRef<string>
    /** Returns whether the menu stays open. */
    choose: (closes: boolean | undefined, isCheckbox: boolean) => boolean
  }
}
export const LIST: InjectionKey<ListContext> = Symbol('muz.list')

/** An item that has this one inside it. */
export interface ListParent {
  level: number
  /** Show what is inside, because the current page is there. */
  reveal: () => void
}
export const LIST_PARENT: InjectionKey<ListParent | undefined> = Symbol('muz.list.parent')

export interface ListSelection {
  multiple: () => boolean
  has: (value: ListValue) => boolean
  select: (value: ListValue) => void
}
export const LIST_SELECTION: InjectionKey<ListSelection | undefined> = Symbol('muz.list.selection')

/** `v-model` of a list, group or menu. Without one, what is around it goes on counting. */
export function provideSelection(model: Ref<ListValue | ListValue[] | undefined>, multiple: () => boolean | undefined, fresh = false): void {
  const given = getCurrentInstance()!.vnode.props ?? {}
  if (!('modelValue' in given || 'model-value' in given)) {
    if (fresh)
      provide(LIST_SELECTION, undefined)
    return
  }
  const isMultiple = (): boolean => multiple() || Array.isArray(model.value)
  const values = (): ListValue[] => Array.isArray(model.value)
    ? model.value
    : model.value === undefined
      ? []
      : [model.value]
  provide(LIST_SELECTION, {
    multiple: isMultiple,
    has: value => values().includes(value),
    select(value) {
      if (!isMultiple()) {
        model.value = value
      }
      else if (values().includes(value)) {
        model.value = values().filter(other => other !== value)
      }
      else {
        model.value = [
          ...values(),
          value,
        ]
      }
    },
  })
}

/** Whether the current one is among these, at any depth. */
export function containsActive(entries: ListEntry[] | undefined, selection: ListSelection | undefined): boolean {
  return !!entries?.some((entry) => {
    if (entry.type === 'divider')
      return false
    if (entry.type !== 'group' && (entry.active || (entry.value !== undefined && !selection?.multiple() && selection?.has(entry.value))))
      return true
    return containsActive(entry.items, selection)
  })
}

export function useList(name: string): ListContext {
  const list = inject(LIST, undefined)
  if (!list)
    throw new Error(`${name} must be used inside MList or MMenu.`)
  return list
}
