<script setup lang="ts">
import { ref } from 'vue'

const name = ref('Acme')
const region = ref('eu')
const range = ref('week')
const backups = ref(true)
const snackbar = useSnackbar()

const regions = [
  { value: 'eu', label: 'Europe (Frankfurt)' },
  { value: 'us', label: 'United States (Virginia)' },
  { value: 'ap', label: 'Asia Pacific (Tokyo)' },
]

function save(): void {
  snackbar.success(`Saved ${name.value}`)
}
</script>

<template>
  <MCard class="w-full max-w-md" title="Project" description="Settings that apply to everyone in it.">
    <div class="grid gap-4">
      <MTextField v-model="name" label="Name" />
      <MSelect v-model="region" label="Region" :options="regions" />
      <MSegmentedButton
        v-model="range"
        required
        aria-label="Reports cover"
        :options="[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]"
      />
      <MSwitch v-model="backups" label="Daily backups" />
    </div>
    <template #footer>
      <MButton icon="check" @click="save">
        Save
      </MButton>
      <MButton variant="text">
        Cancel
      </MButton>
    </template>
  </MCard>
</template>
