<script setup lang="ts" generic="T extends ListValue | ListValue[]">
import type { ListItemData, ListProps, ListValue } from './list'
import type { ListEntrySlots } from './ListEntries'
import { computed, getCurrentInstance, provide } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { LIST, LIST_PARENT, provideSelection, rowsUi } from './context'
import { listMaterial } from './list.material'
import { listNormal } from './list.normal'
import ListEntries from './ListEntries'

const _props = withDefaults(defineProps<ListProps>(), {
  variant: 'inset',
  color: 'primary',
  size: 'md',
  bordered: undefined,
  disableAnimation: undefined,
})
const emit = defineEmits<{
  /** With `items`: a row was pressed. */
  select: [item: ListItemData, event: MouseEvent]
}>()
defineSlots<ListEntrySlots & {
  /** `MListItem`s, `MListGroup`s and `MDivider`s. Replaces `items`. */
  default?: () => unknown
  /** With `items`: buttons next to each row. They are outside of its button. */
  actions?: (props: { item: ListItemData }) => unknown
}>()
/** Value of the selected item, or a list of values with `multiple`. */
const model = defineModel<T>()
/** Values of the items that show the items inside them. Without it, every item looks after itself. */
const opened = defineModel<ListValue[]>('opened')

const props = useDefaults(_props, 'MList')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const recipe = useThemeRecipe({ material: listMaterial, normal: listNormal })
const rail = computed(() => !!props.rail)
/** A rail has no room for rows from edge to edge. */
const variant = computed(() => rail.value
  ? 'inset'
  : props.variant ?? 'inset')

provide(LIST, {
  kind: 'list',
  look: computed(() => ({
    variant: variant.value,
    color: props.color,
    size: props.size,
    itemRadius: props.itemRadius,
  })),
  still: animationDisabled,
  rail,
  guides: computed(() => !!props.guides),
  navigation: computed(() => !!props.navigation),
  ui: computed(() => rowsUi(props.ui)),
  opened: 'opened' in (getCurrentInstance()!.vnode.props ?? {})
    ? opened
    : undefined,
})
provide(LIST_PARENT, undefined)
provideSelection(model, () => props.multiple, true)

const ui = computed(() => recipe.value({
  variant: variant.value,
  size: props.size,
  rail: rail.value,
  divided: props.divided,
  surface: !!(props.elevation || props.bordered),
}))
</script>

<!-- `role`: Safari drops that of a list without bullets. -->
<template>
  <ul
    role="list"
    :class="ui.root({ class: [props.radius && RADIUS_CLASS[props.radius], surfaceClass(props), props.ui?.root, props.class] })"
    :data-rail="rail ? '' : undefined"
    :data-mz-motion="motionAttr"
  >
    <slot>
      <ListEntries :items="props.items" :rows="$slots" @choose="(item: ListItemData, event: MouseEvent) => emit('select', item, event)" />
    </slot>
  </ul>
</template>
