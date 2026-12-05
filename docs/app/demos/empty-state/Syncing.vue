<script setup lang="ts">
import { ref } from 'vue'

const syncing = ref(true)
const people = [
  { name: 'Ada Lovelace' },
  { name: 'Grace Hopper' },
  { name: 'Alan Turing' },
  { name: 'Katherine Johnson' },
  { name: 'Edsger Dijkstra' },
  { name: 'Barbara Liskov' },
]
</script>

<template>
  <div class="flex w-full max-w-xl flex-col items-start gap-3">
    <MSwitch v-model="syncing" label="Syncing" />
    <MEmptyState
      variant="outlined"
      scene="list"
      icon="person"
      color="primary"
      :orbit="people"
      :loading="syncing"
      :title="syncing ? 'Syncing customers' : 'No customers yet'"
      :description="syncing ? 'Your customers are on their way. Check back in a few minutes.' : 'Customers show up here once they sign up.'"
      class="w-full"
    >
      <template #actions>
        <MButton v-if="syncing" variant="outlined" icon="notifications">
          Notify me
        </MButton>
        <MButton variant="outlined" icon="refresh">
          Refresh
        </MButton>
      </template>
    </MEmptyState>
  </div>
</template>
