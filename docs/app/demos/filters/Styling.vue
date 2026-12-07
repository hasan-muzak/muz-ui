<script setup lang="ts">
import type { FilterValues } from '@badelellc/ui'
import { ref } from 'vue'
import { invoiceFilters } from './invoices'

const values = ref<FilterValues>({
  status: ['open', 'overdue'],
})
</script>

<template>
  <!--
    `trigger*` reaches the button that opens the panel, `chip*` the tags, `editor*` the field of
    each filter under the name of its kind: `editorCheckboxOption*`, `editorMin*`, `editorText*` and so on.
  -->
  <MFilters
    v-model="values"
    :filters="invoiceFilters"
    :ui="{
      count: 'bg-tertiary text-on-tertiary',
      triggerLabel: 'font-semibold',
      chipName: 'text-primary',
      sectionTitle: 'tracking-wide uppercase',
      editorCheckboxOptionLabel: 'font-medium',
    }"
  />
</template>
