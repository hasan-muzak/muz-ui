<script setup lang="ts">
const open = ref(true)
</script>

<template>
  <MList class="max-w-xs" surface>
    <MListGroup v-model:open="open" label="Monitor" collapsible>
      <MListItem title="Live events" icon="sensors" />
      <MListItem title="Alerts" icon="notifications" trailing="3" />
    </MListGroup>
    <MListGroup label="Reports" collapsible :open="false">
      <MListItem title="Revenue" icon="payments" />
      <MListItem title="Retention" icon="stacked_line_chart" />
    </MListGroup>
  </MList>
</template>
