<script setup lang="ts">
import type { TestimonialItem } from '@muz/ui'
import { brands } from '../logo-cloud/brands'

const items: TestimonialItem[] = [
  {
    quote: 'We moved forty services in a quarter and our on-call pages went from twelve a week to one. Nobody misses the old setup.',
    name: 'Grace Hopper',
    role: 'VP of engineering',
    company: 'Globex',
    logo: brands[1]!.logo,
    metric: { value: '12 to 1', label: 'on-call pages a week' },
  },
]
</script>

<template>
  <div class="flex w-full flex-col gap-12">
    <MTestimonials layout="single" :items="items" />
    <MTestimonials layout="single" look="contrast" :items="items">
      <template #media>
        <!-- A video's thumbnail: a picture of the app's with a play button over it. -->
        <button type="button" class="group relative flex aspect-video w-full items-center justify-center overflow-clip rounded-lg bg-linear-to-br from-tone/40 to-tone/5 focus-ring" aria-label="Play the interview with Grace Hopper">
          <span class="flex size-14 items-center justify-center rounded-full bg-on-surface text-surface shadow-elevation-3 transition-transform motion-200 group-hover:scale-105">
            <MIcon name="play_arrow" fill :size="28" />
          </span>
        </button>
      </template>
    </MTestimonials>
  </div>
</template>
