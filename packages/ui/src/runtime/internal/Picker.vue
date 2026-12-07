<script setup lang="ts">
import type { VNodeChild } from 'vue'
import type { AvatarSlots } from '../components/avatar/avatar'
import type { SelectOption } from '../components/select/select'
import type { TagSlots } from '../components/tag/tag'
import type { PickerKind, PickerModel, PickerSettings } from './usePicker'
import { PopoverContent, PopoverRoot } from 'reka-ui'
import { computed, mergeProps, nextTick, shallowRef, useAttrs, useId, useTemplateRef, watch } from 'vue'
import { partAvatarProps } from '../components/avatar/avatar'
import MAvatar from '../components/avatar/Avatar.vue'
import MIcon from '../components/icon/Icon.vue'
import { menuMaterial } from '../components/menu/menu.material'
import { menuNormal } from '../components/menu/menu.normal'
import MRipple from '../components/ripple/Ripple.vue'
import { selectMaterial } from '../components/select/select.material'
import { selectNormal } from '../components/select/select.normal'
import MTag from '../components/tag/Tag.vue'
import { useMotionSetting } from '../composables/useMotionSetting'
import { useMuzContext } from '../composables/useMuz'
import { useThemeRecipe } from '../composables/useThemeRecipe'
import { baseTheme } from '../utils/themes'
import { TONE_CLASS } from '../utils/tone'
import { forwardUi } from '../utils/ui'
import Field from './Field.vue'
import { onFormReset } from './formReset'
import PickerList from './PickerList.vue'
import Portal from './Portal.vue'
import { useOverlay } from './useOverlay'
import { labelOf, usePicker } from './usePicker'
import { useTextControl } from './useTextControl'

/**
 * Select, autocomplete and combobox: a field with a list below it. Not exported.
 *
 * Focus stays in the field, and `aria-activedescendant` says which option is meant. So
 * the list is data and not elements, and most of it does not have to be in the page.
 * A native `<select>` that nobody sees has the values for the form and its validation.
 */
defineOptions({ inheritAttrs: false })
const { kind, settings } = defineProps<{
  kind: PickerKind
  /** The component's props, with the provider's defaults. */
  settings: PickerSettings
}>()
const emit = defineEmits<{
  select: [option: SelectOption]
  clear: []
}>()
const slots = defineSlots<{
  label?: () => VNodeChild
  leading?: () => VNodeChild
  trailing?: () => VNodeChild
  description?: () => VNodeChild
  option?: (props: { option: SelectOption, selected: boolean, active: boolean, search: string }) => VNodeChild
  selection?: (props: { options: SelectOption[] }) => VNodeChild
  empty?: (props: { search: string }) => VNodeChild
  header?: () => VNodeChild
  footer?: () => VNodeChild
}>()
const model = defineModel<PickerModel>()
const open = defineModel<boolean>('open', { default: false })
const search = defineModel<string>('search', { default: '' })

const attrs = useAttrs()
const context = useMuzContext()
const { animationDisabled, motionAttr } = useMotionSetting(settings)
const generatedId = useId()
const id = computed(() => (attrs.id as string | undefined) ?? generatedId)
const isSelect = computed(() => kind === 'select')

const picker = usePicker(kind, settings, {
  model,
  search,
  open,
  onSelect: option => emit('select', option),
})
const { canChange, values, selected, query, rows, activeIndex, activeBy } = picker

/* ── The field ── */

const field = useTemplateRef<{ box: HTMLElement | null }>('field')
const button = useTemplateRef<HTMLButtonElement>('button')
const native = useTemplateRef<HTMLSelectElement>('native')
const { input, bind } = useTextControl(computed({
  get: () => picker.text.value,
  set: (text) => {
    if (text === picker.text.value)
      return
    picker.type(text)
    // Typed before hydration, and left since.
    if (document.activeElement !== input.value)
      picker.leave()
  },
}), {}, undefined, true)
const control = computed(() => (isSelect.value
  ? button.value
  : input.value) ?? undefined)
function focus(): void {
  control.value?.focus()
}

const hasTags = computed(() => !!settings.multiple && (!isSelect.value || !!settings.tags) && values.value.length > 0)
const tags = computed(() => {
  const max = settings.maxTags ?? Infinity
  return {
    shown: selected.value.slice(0, max),
    more: Math.max(0, selected.value.length - max),
  }
})
const tagSize = computed(() => settings.size === 'lg'
  ? 'md'
  : 'sm')
const summary = computed(() => selected.value.map(labelOf).join(', '))
/** The icon or picture of what is selected. */
const single = computed(() => settings.multiple || settings.icon !== undefined || slots.leading || picker.isEditing.value
  ? undefined
  : selected.value[0])
const fieldSettings = computed(() => ({
  ...settings,
  icon: settings.icon ?? (single.value?.avatar
    ? undefined
    : single.value?.icon),
}))
const hasClear = computed(() => settings.clearable && canChange.value && (values.value.length > 0 || query.value !== ''))
const hasArrow = computed(() => kind !== 'combobox' || !!settings.options?.length)

/* ── The form ── */

const nativeError = shallowRef<string>()
/** A reset changes the native element behind Vue's back, so it gets a new one. */
const resets = shallowRef(0)
const initial = Array.isArray(model.value)
  ? [...model.value]
  : model.value
onFormReset(() => native.value, () => {
  model.value = Array.isArray(initial)
    ? [...initial]
    : initial
  picker.stopEditing()
  nativeError.value = undefined
  resets.value++
})
watch(values, () => {
  // Once it has complained, the message follows what is selected.
  if (nativeError.value !== undefined) {
    nextTick(() => {
      nativeError.value = native.value?.validity.valid ? undefined : native.value?.validationMessage
    })
  }
})
function onInvalid(event: Event): void {
  const el = native.value!
  event.preventDefault()
  nativeError.value = el.validationMessage
  const first = el.form?.querySelector(':is(input, select, textarea):invalid')
  if (!first || first === el)
    focus()
}

/* ── The panel ── */

/** A combobox without anything to suggest is a text field. */
const isShown = computed({
  get: () => open.value && canChange.value && (kind !== 'combobox' || rows.value.length > 0 || !!settings.loading || !!slots.empty),
  set: (value) => {
    open.value = value
  },
})
const { present, onAfterLeave, onCloseAutoFocus } = useOverlay(isShown, {
  kind: 'popover',
  onClose: () => {},
  onClosed: () => {},
})
const menu = useThemeRecipe({ material: menuMaterial, normal: menuNormal })
const select = useThemeRecipe({ material: selectMaterial, normal: selectNormal })
const ui = computed(() => menu.value({
  variant: baseTheme(context.theme.value) === 'material'
    ? 'flush'
    : 'inset',
  animated: !animationDisabled.value,
}))
// The tags' and the avatar's parts. Their roots are this one's `tag` and `avatar`.
const tagUi = computed(() => ({
  ...forwardUi<TagSlots>(settings.ui, 'tag'),
  root: undefined,
}))
const avatarUi = computed(() => ({
  ...forwardUi<AvatarSlots>(settings.ui, 'avatar'),
  root: undefined,
}))
const parts = computed(() => select.value({
  size: settings.size,
  // While someone types the rows change, and the panel should not.
  fits: isSelect.value && rows.value.length <= 100,
  open: isShown.value,
}))

/** Reka: Escape, or a press or focus somewhere else. */
function onOpenChange(isOpen: boolean): void {
  if (isOpen)
    return
  picker.hide()
  // Back to what is selected.
  if (kind === 'autocomplete' && !settings.multiple)
    picker.stopEditing()
}
/** The field opens and closes the panel by itself. */
function onOutside(event: Event): void {
  if (field.value?.box?.contains(event.target as Node))
    event.preventDefault()
}
function onCloseFocus(event: Event): void {
  onCloseAutoFocus(event)
  // Focus has never been in the panel.
  event.preventDefault()
}

/* ── Pointer and keys ── */

function onBoxClick(event: MouseEvent): void {
  if (!canChange.value)
    return
  const pressed = (event.target as Element).closest('button')
  const isToggle = pressed?.hasAttribute('data-mz-toggle')
  // The other buttons in the field, and what an app puts there
  if ((pressed && pressed !== button.value && !isToggle) || (event.target as Element).closest('a, [data-mz-remove]'))
    return
  // Safari does not focus a button that is pressed.
  focus()
  if (isSelect.value || isToggle) {
    isShown.value
      ? onOpenChange(false)
      : picker.show()
    return
  }
  if (isShown.value)
    return
  picker.show()
  // So that typing replaces it. The text of a combobox may need a correction.
  if (kind === 'autocomplete' && !picker.isEditing.value)
    input.value?.select()
}

function onKeydown(event: KeyboardEvent): void {
  if (event.isComposing || event.defaultPrevented || !canChange.value)
    return
  const { key } = event
  const hasModifier = event.ctrlKey || event.metaKey || event.altKey
  const isOpen = isShown.value

  if (key === 'ArrowDown' || key === 'ArrowUp') {
    event.preventDefault()
    if (event.altKey && key === 'ArrowUp') {
      picker.hide()
    }
    else if (isOpen) {
      picker.move(key === 'ArrowDown'
        ? 1
        : -1)
    }
    else {
      picker.show(key === 'ArrowDown'
        ? 'first'
        : 'last')
    }
  }
  else if (key === 'PageDown' || key === 'PageUp') {
    if (!isOpen)
      return
    event.preventDefault()
    picker.move(key === 'PageDown'
      ? 10
      : -10)
  }
  // In a text they are for the cursor.
  else if ((key === 'Home' || key === 'End') && isSelect.value && !hasModifier) {
    event.preventDefault()
    picker.show()
    picker.moveTo(key === 'Home'
      ? 'first'
      : 'last')
  }
  else if (key === 'Enter' && !hasModifier) {
    if (isOpen && activeIndex.value >= 0) {
      event.preventDefault()
      picker.choose(rows.value[activeIndex.value])
    }
    else if (isSelect.value) {
      event.preventDefault()
      picker.show('first')
    }
    // The text of a tag that is not one yet, before the form is sent
    else if (kind === 'combobox' && settings.multiple && query.value) {
      event.preventDefault()
      picker.leave()
    }
    else if (isOpen) {
      picker.hide()
    }
  }
  else if (key === 'Tab') {
    // Whoever went there with the keys means it. One that is only highlighted does not count.
    if (isOpen && !settings.multiple && activeBy.value === 'keys')
      picker.choose(rows.value[activeIndex.value])
  }
  else if (key === 'Backspace' || key === 'Delete') {
    if (isSelect.value) {
      if (settings.clearable && values.value.length && !isOpen)
        onClear()
    }
    else if (key === 'Backspace' && settings.multiple && values.value.length && input.value?.value === '') {
      picker.remove(values.value.at(-1)!)
    }
  }
  else if (isSelect.value && key.length === 1 && !hasModifier) {
    event.preventDefault()
    if (!picker.typeahead(key) && key === ' ') {
      isOpen
        ? picker.choose(rows.value[activeIndex.value])
        : picker.show('first')
    }
  }
}
function onKeyup(event: KeyboardEvent): void {
  // Firefox presses a button when the space bar comes up.
  if (event.key === ' ' && isSelect.value)
    event.preventDefault()
}
function onBlur(): void {
  // Another window, and this field has focus when they come back
  if (document.activeElement !== control.value)
    picker.leave()
}
function onClear(): void {
  picker.clear()
  emit('clear')
  focus()
}
const listeners = { onKeydown, onKeyup, onBlur }

/** What is for the control: everything but the style. */
const rest = computed(() => ({ ...attrs, style: undefined }))
/** The list is called what the field is called. */
const listName = computed(() => ({
  label: (attrs['aria-label'] as string | undefined) ?? settings.label,
  labelledBy: attrs['aria-labelledby'] as string | undefined,
}))
const combobox = computed(() => ({
  'role': 'combobox',
  'aria-haspopup': 'listbox' as const,
  'aria-expanded': isShown.value,
  'aria-controls': isShown.value
    ? `${id.value}-list`
    : undefined,
  'aria-activedescendant': isShown.value && activeIndex.value >= 0
    ? `${id.value}-${activeIndex.value}`
    : undefined,
  'aria-autocomplete': isSelect.value
    ? undefined
    : 'list' as const,
  'aria-required': settings.required
    ? 'true' as const
    : undefined,
  'aria-readonly': settings.readonly
    ? 'true' as const
    : undefined,
  // Those are the native element's.
  'name': undefined,
  'required': undefined,
}))

defineExpose({
  control,
  focus,
})
</script>

<template>
  <Field
    :id="id"
    ref="field"
    :settings="fieldSettings"
    :kind="isSelect ? 'button' : undefined"
    :tags="hasTags"
    :style="attrs.style as string"
    :described-by="attrs['aria-describedby'] as string"
    :error="settings.error || nativeError"
    :prefix="settings.prefix"
    :still="animationDisabled"
    :motion-attr="motionAttr"
    @press="focus"
    @open="onBoxClick"
  >
    <template v-if="$slots.label" #label>
      <slot name="label" />
    </template>
    <template v-if="$slots.leading || single?.avatar" #leading>
      <slot name="leading">
        <MAvatar v-bind="partAvatarProps(single!.avatar!, labelOf(single!))" :class="parts.avatar({ class: settings.ui?.avatar })" :ui="avatarUi" />
      </slot>
    </template>
    <template #default="{ control: shared, inputClass, floating, tagClass, placeholderClass }">
      <template v-if="hasTags">
        <MTag
          v-for="option in tags.shown"
          :key="`${typeof option.value}:${option.value}`"
          data-mz-picked
          :size="tagSize"
          :label="labelOf(option)"
          :icon="option.icon"
          :avatar="option.avatar"
          :color="option.color"
          :removable="canChange"
          :remove-label="settings.removeLabel"
          :disabled="settings.disabled"
          :class="tagClass"
          :ui="tagUi"
          :tabindex="-1"
          @mousedown.prevent
          @remove="picker.remove(option.value), focus()"
        />
        <MTag v-if="tags.more" :size="tagSize" :label="`\u200E+${tags.more}`" :disabled="settings.disabled" :class="tagClass" :ui="tagUi" />
      </template>
      <button
        v-if="isSelect"
        v-bind="mergeProps(rest, listeners, shared, combobox)"
        ref="button"
        type="button"
        :data-empty="values.length ? undefined : ''"
        :class="inputClass"
      >
        <!-- The tags are beside it. -->
        <span v-if="hasTags" class="sr-only">{{ summary }}</span>
        <slot v-else-if="values.length" name="selection" :options="selected">
          {{ summary }}
        </slot>
        <span v-else :class="placeholderClass">{{ settings.placeholder }}</span>
      </button>
      <input
        v-else
        v-bind="mergeProps({ autocomplete: 'off', autocorrect: 'off', autocapitalize: 'none', spellcheck: 'false' }, rest, bind, listeners, shared, combobox)"
        ref="input"
        type="text"
        :placeholder="hasTags ? undefined : settings.placeholder ?? (floating ? ' ' : undefined)"
        :class="inputClass"
      >
      <select
        :key="resets"
        ref="native"
        :name="settings.name"
        :multiple="settings.multiple"
        :required="settings.required && !settings.readonly"
        :disabled="settings.disabled"
        tabindex="-1"
        aria-hidden="true"
        :class="parts.native({ class: settings.ui?.native })"
        @invalid="onInvalid"
      >
        <option v-if="!settings.multiple" value="" />
        <option v-for="value in values" :key="`${typeof value}:${value}`" :value="String(value)" selected />
      </select>
    </template>
    <!-- Not stops for Tab: whoever uses the keys can do the same with them. -->
    <template v-if="hasClear" #buttons="{ button: buttonClass, buttonIcon, buttonRipple }">
      <button type="button" tabindex="-1" :aria-label="settings.clearLabel" :class="buttonClass" @mousedown.prevent @click="onClear">
        <MRipple :ui="buttonRipple" />
        <MIcon name="close" :class="buttonIcon" />
      </button>
    </template>
    <template v-if="hasArrow || $slots.trailing" #trailing="{ button: buttonClass, buttonIcon, buttonRipple }">
      <slot name="trailing">
        <MIcon v-if="settings.trailingIcon" :name="settings.trailingIcon" :class="parts.trailingIcon({ class: settings.ui?.trailingIcon })" />
      </slot>
      <MIcon v-if="isSelect" name="keyboard_arrow_down" :class="parts.arrow({ class: settings.ui?.arrow })" />
      <button v-else-if="hasArrow" type="button" data-mz-toggle tabindex="-1" :aria-label="settings.toggleLabel" :aria-expanded="isShown" :disabled="!canChange" :class="buttonClass" @mousedown.prevent>
        <MRipple v-if="canChange" :ui="buttonRipple" />
        <MIcon name="keyboard_arrow_down" :class="parts.arrow({ class: [buttonIcon, settings.ui?.arrow] })" />
      </button>
    </template>
    <template v-if="$slots.description" #description>
      <slot name="description" />
    </template>
  </Field>

  <PopoverRoot :open="isShown" @update:open="onOpenChange">
    <Portal v-if="present" :animation-disabled="animationDisabled">
      <PopoverContent
        as-child
        side="bottom"
        align="start"
        :side-offset="4"
        :collision-padding="8"
        :reference="field?.box ?? undefined"
        @open-auto-focus.prevent
        @pointer-down-outside="onOutside"
        @focus-outside="onOutside"
        @close-auto-focus="onCloseFocus"
        @after-leave="onAfterLeave"
      >
        <!-- The listbox inside is what it is about. -->
        <div
          role="presentation"
          :aria-labelledby="undefined"
          :class="ui.root({ class: [TONE_CLASS[settings.color ?? 'primary'], parts.menu(), settings.ui?.menu] })"
        >
          <div v-if="$slots.header" :class="ui.header({ class: settings.ui?.header })" @mousedown.prevent>
            <slot name="header" />
          </div>
          <PickerList
            :id="id"
            :picker="picker"
            :settings="settings"
            :search="query"
            :searchable="!isSelect"
            :viewport-class="ui.viewport({ class: [parts.list(), settings.ui?.list] })"
            :label="listName.label"
            :labelled-by="listName.labelledBy"
            :still="animationDisabled"
          >
            <template v-if="$slots.option" #option="scope">
              <slot name="option" v-bind="scope" />
            </template>
            <template v-if="$slots.empty" #empty="scope">
              <slot name="empty" v-bind="scope" />
            </template>
          </PickerList>
          <div v-if="$slots.footer" :class="ui.footer({ class: settings.ui?.footer })" @mousedown.prevent>
            <slot name="footer" />
          </div>
        </div>
      </PopoverContent>
    </Portal>
  </PopoverRoot>
</template>
