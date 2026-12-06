<script setup lang="ts">
import { ref } from 'vue'
import { shortItems } from './items'

const open = ref(true)
const announcement = {
  badge: 'New',
  label: 'Search now takes vectors.',
  linkLabel: 'Read the post',
  href: '#post',
}
</script>

<template>
  <div class="flex w-full flex-col items-start gap-3">
    <div class="isolate h-[28rem] w-full overflow-hidden rounded-xl border border-outline-variant bg-background">
      <MSiteHeader
        v-model:announcement-open="open"
        :items="shortItems"
        look="lined"
        brand="Acme"
        logo="deployed_code"
        collapse="sm"
        :sticky="false"
        :announcement="announcement"
      >
        <template #actions>
          <MButton size="sm" href="#start">
            Get started
          </MButton>
        </template>
      </MSiteHeader>
    </div>
    <MButton variant="outlined" size="sm" icon="replay" :disabled="open" @click="open = true">
      Show it again
    </MButton>
  </div>
</template>
