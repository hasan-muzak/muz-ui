<script setup lang="ts">
import type { TabPanelProps } from './tabs'
import { TabsContent } from 'reka-ui'
import { computed, ref, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useTabs } from './context'

const _props = withDefaults(defineProps<TabPanelProps>(), { disableAnimation: undefined })
defineSlots<{
  /** Content. */
  default?: () => unknown
}>()

const props = useDefaults(_props, 'MTabPanel')
const { motionAttr } = useMotionSetting(props)
const { props: root, ui, still, selected, mount } = useTabs('MTabPanel')

const isSelected = computed(() => selected.value === props.value)
const visited = ref(isSelected.value)
watch(isSelected, (value) => {
  if (value)
    visited.value = true
}, { flush: 'sync' })
const isThere = computed(() => isSelected.value || mount.value === 'all' || (mount.value === 'visited' && visited.value))
</script>

<template>
  <TabsContent
    :value="props.value"
    :class="ui.panel({ animated: !(props.disableAnimation ?? still), class: [root.ui?.panel, props.class] })"
    :data-mz-motion="motionAttr"
  >
    <slot v-if="isThere" />
  </TabsContent>
</template>
