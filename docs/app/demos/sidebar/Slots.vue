<script setup lang="ts">
import { sections } from './app'
import Frame from './Frame.vue'

const projects = [
  { title: 'Storefront', description: 'Production', value: 'storefront' },
  { title: 'Test app', description: 'Local', value: 'test' },
]
const project = ref('storefront')
const current = computed(() => projects.find(one => one.value === project.value)!)
</script>

<template>
  <Frame inset>
    <MSidebar :sections="sections" model-value="start">
      <template #header="{ collapsed }">
        <MMenu v-if="!collapsed" v-model="project" :items="projects" align="start">
          <template #trigger>
            <button type="button" class="flex min-w-0 grow cursor-pointer items-center gap-2 rounded-sm p-1.5 text-start focus-ring hover:bg-on-surface/8">
              <MAvatar :name="current.title" size="sm" color="tertiary" class="shrink-0" />
              <span class="flex min-w-0 grow flex-col">
                <span class="truncate text-sm/5 font-medium">{{ current.title }}</span>
                <span class="truncate text-xs/4 text-on-surface-variant">{{ current.description }}</span>
              </span>
              <MIcon name="unfold_more" class="text-on-surface-variant" />
            </button>
          </template>
        </MMenu>
      </template>
      <template #footer>
        <MCard title="Finish setup" title-variant="label" size="sm" variant="filled">
          <MProgressBar :value="50" label="3 of 6 done" />
        </MCard>
      </template>
      <template #rail-footer>
        <MButton variant="text" icon="help" aria-label="Help" />
        <MAvatar name="Ada Lovelace" size="sm" />
      </template>
    </MSidebar>
  </Frame>
</template>
