<script setup lang="ts">
import { shortItems } from './items'

const layouts = ['center', 'start', 'split', 'pill'] as const
</script>

<template>
  <!-- Each header's menus open over the ones below it. -->
  <div class="isolate flex w-full flex-col gap-4 pb-[24rem]">
    <div v-for="layout in layouts" :key="layout" class="relative focus-within:z-50 hover:z-50">
      <span class="mb-1.5 block font-mono text-[0.6875rem] text-on-surface-variant">{{ layout }}</span>
      <div class="h-24 border border-outline-variant bg-background">
        <MSiteHeader :items="shortItems" :layout="layout" look="plain" brand="Acme" logo="deployed_code" collapse="sm" :sticky="false" :transparent="false">
          <template #actions>
            <MButton size="sm" href="#start">
              Get started
            </MButton>
          </template>
        </MSiteHeader>
      </div>
    </div>
  </div>
</template>
