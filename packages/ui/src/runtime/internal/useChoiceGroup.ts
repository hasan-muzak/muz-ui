import type { ComputedRef, InjectionKey, Ref, ShallowRef } from 'vue'
import type { ChoiceGroupProps, ChoiceValue } from '../components/choice/choice'
import type { ComponentDefaults } from '../config'
import { computed, nextTick, provide, shallowRef, useId, watch } from 'vue'
import { onFormReset } from './formReset'

/** What a group tells the checkboxes or radio buttons in it. */
export interface ChoiceGroupContext {
  name: ComputedRef<string | undefined>
  /** Every choice is natively required, so the browser's own validation works. */
  required: ComputedRef<boolean>
  invalid: ComputedRef<boolean>
  /** Nothing in the group can be changed now. */
  loading: ComputedRef<boolean>
  /** Whether this is the choice the group is waiting for. */
  isSpinning: (value: ChoiceValue | undefined) => boolean
  isChecked: (value: ChoiceValue | undefined) => boolean
  isDisabled: (value: ChoiceValue | undefined) => boolean
  toggle: (value: ChoiceValue | undefined, checked: boolean) => void
  /** Goes up when the native inputs may no longer match the model. */
  revision: ShallowRef<number>
}

export const CHECKBOX_GROUP: InjectionKey<ChoiceGroupContext> = Symbol('muz.checkbox-group')
export const RADIO_GROUP: InjectionKey<ChoiceGroupContext> = Symbol('muz.radio-group')
export const CHIP_GROUP: InjectionKey<ChoiceGroupContext> = Symbol('muz.chip-group')
/** A group of chips holds one value or several. */
export const CHIP_GROUP_KIND: InjectionKey<{ multiple: () => boolean, clearable: () => boolean }> = Symbol('muz.chip-group-kind')

const LOOK_PROPS = [
  'variant',
  'color',
  'size',
  'controlSize',
  'controlPosition',
  'radius',
  'elevation',
  'bordered',
] as const

/** The group's own settings as defaults of the choices in it, so each can still differ. */
export function lookDefaults<K extends string = typeof LOOK_PROPS[number]>(
  name: keyof ComponentDefaults,
  props: { [P in K]?: unknown },
  keys: readonly K[] = LOOK_PROPS as unknown as K[],
): ComponentDefaults {
  return {
    [name]: Object.fromEntries(keys.flatMap(key => props[key] === undefined
      ? []
      : [
          [key, props[key]],
        ])),
  }
}

export interface ChoiceGroupOptions<T> {
  key: InjectionKey<ChoiceGroupContext>
  props: Pick<ChoiceGroupProps, 'loading' | 'disabled' | 'required' | 'invalid' | 'error' | 'name'>
  model: Ref<T>
  root: () => HTMLElement | null | undefined
  /** Radio buttons need a shared name to act as a group. */
  needsName: boolean
  has: (model: T, value: ChoiceValue | undefined) => boolean
  change: (model: T, value: ChoiceValue | undefined, checked: boolean) => T
  isEmpty: (model: T) => boolean
  isLocked?: (model: T, value: ChoiceValue | undefined) => boolean
}

/** Stands for "select all" where a value is expected. */
export const ALL = Symbol('all')
type Changed = ChoiceValue | typeof ALL | undefined

export interface ChoiceGroupState {
  /** Say that "select all" was pressed, which does not go through the group. */
  changed: (what: typeof ALL) => void
  isSpinning: (what: Changed) => boolean
}

/** The state shared by `MCheckboxGroup` and `MRadioGroup`. */
export function useChoiceGroup<T>(options: ChoiceGroupOptions<T>): ChoiceGroupState {
  const { props, model } = options
  const generatedName = useId()
  const revision = shallowRef(0)
  const initial = model.value

  // A controlled model changes only when the parent has rendered. Two changes
  // before that (both made before hydration, say) must add up.
  let latest = model.value
  watch(model, (value) => {
    latest = value
  }, { flush: 'sync' })
  function set(value: T): void {
    latest = value
    model.value = value
    nextTick(() => {
      latest = model.value
      revision.value++
    })
  }

  // What `loading` is about: the last change, until loading has ended.
  const last = shallowRef<{ what: Changed }>()
  watch(() => props.loading, (loading) => {
    if (!loading)
      last.value = undefined
  })
  const isSpinning = (what: Changed): boolean => !!props.loading && (!last.value || last.value.what === what)

  provide(options.key, {
    loading: computed(() => !!props.loading),
    isSpinning,
    name: computed(() => props.name ?? (options.needsName
      ? generatedName
      : undefined)),
    required: computed(() => !!props.required && options.isEmpty(model.value)),
    invalid: computed(() => !!props.invalid || !!props.error),
    isChecked: value => options.has(model.value, value),
    isDisabled: value => !!props.disabled || !!options.isLocked?.(model.value, value),
    toggle(value, checked) {
      last.value = { what: value }
      set(options.change(latest, value, checked))
    },
    revision,
  })
  onFormReset(options.root, () => set(initial))

  return {
    isSpinning,
    changed(what) {
      last.value = { what }
    },
  }
}
