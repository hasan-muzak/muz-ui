<script setup lang="ts">
import { inject, provide } from 'vue'
import { APP_LAYOUT } from '../components/app-layout/context'
import MDrawer from '../components/drawer/Drawer.vue'
import { useDirection } from './useDirection'

/** The navigation of a layout on a narrow screen: Material's modal navigation drawer. Not exported. */
const { label, still } = defineProps<{ label: string, still: boolean }>()
const open = defineModel<boolean>('open', { required: true })

// What is inside knows it is in a drawer: it does not fold, and a choice closes it.
const layout = inject(APP_LAYOUT, null)
if (layout)
  provide(APP_LAYOUT, { ...layout, inDrawer: true })
const direction = useDirection()
</script>

<template>
  <MDrawer
    v-model:open="open"
    :title="label"
    :side="direction === 'rtl' ? 'right' : 'left'"
    size="sm"
    :closable="false"
    :disable-animation="still"
    :ui="{ header: 'sr-only', root: 'w-auto max-w-[calc(100%-3rem)]', body: 'flex p-0 first:pt-0 last:pb-0' }"
  >
    <slot />
  </MDrawer>
</template>
