<script setup lang="ts">
import { shortItems } from './items'

const looks = [
  { look: 'lined', page: 'bg-background' },
  { look: 'plain', page: 'bg-background' },
  { look: 'cards', page: 'bg-surface-container-low' },
  { look: 'contrast', page: 'bg-background' },
  { look: 'soft', page: 'bg-linear-to-b from-primary/5 to-background' },
] as const
</script>

<template>
  <!-- Each header's menus open over the ones below it. -->
  <div class="isolate flex w-full flex-col gap-4 pb-[24rem]">
    <div v-for="{ look, page } in looks" :key="look" class="relative focus-within:z-50 hover:z-50">
      <span class="mb-1.5 block font-mono text-[0.6875rem] text-on-surface-variant">{{ look }}</span>
      <div class="h-24 border border-outline-variant" :class="[page]">
        <MSiteHeader :items="shortItems" :look="look" brand="Acme" logo="deployed_code" collapse="sm" :sticky="false">
          <template #actions>
            <MButton variant="text" size="sm" href="#sign-in">
              Sign in
            </MButton>
            <MButton size="sm" href="#start" :class="look === 'soft' ? 'rounded-pill' : undefined">
              Get started
            </MButton>
          </template>
        </MSiteHeader>
      </div>
    </div>
  </div>
</template>
