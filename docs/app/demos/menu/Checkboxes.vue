<script setup>
import { ref } from 'vue'

const columns = ref(['name', 'status'])
const compact = ref(false)
const density = ref('default')
</script>

<template>
  <MMenu>
    <template #trigger>
      <MButton variant="outlined" icon="tune">
        View
      </MButton>
    </template>
    <MListGroup v-model="columns" multiple label="Columns">
      <MListItem value="name" title="Name" />
      <MListItem value="status" title="Status" />
      <MListItem value="owner" title="Owner" />
    </MListGroup>
    <MListGroup v-model="density" label="Density">
      <MListItem value="default" title="Default" />
      <MListItem value="tight" title="Tight" />
    </MListGroup>
    <MDivider />
    <MListItem v-model="compact" title="Wrap long text" />
  </MMenu>
</template>
