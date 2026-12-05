<script setup lang="ts">
import { ref } from 'vue'

const projects = [
  { name: 'Website', icon: 'language', description: 'acme.dev' },
  { name: 'Shop', icon: 'storefront', description: 'shop.acme.dev' },
]
const chosen = ref('Website')
</script>

<template>
  <MCardGroup class="w-full max-w-3xl" :min-width="200">
    <MCard
      v-for="project in projects"
      :key="project.name"
      :title="project.name"
      :icon="project.icon"
      :description="project.description"
      :active="project.name === chosen"
      pressable
      :aria-pressed="project.name === chosen"
      @click="chosen = project.name"
    >
      <template #actions>
        <MButton icon="more_horiz" variant="text" color="secondary" :aria-label="`More about ${project.name}`" />
      </template>
    </MCard>
    <MCard title="Documentation" icon="menu_book" description="A link, all of it" href="#pressing" variant="elevated" />
  </MCardGroup>
</template>
