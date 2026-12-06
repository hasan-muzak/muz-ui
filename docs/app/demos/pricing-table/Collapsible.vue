<script setup lang="ts">
import { plans, sections } from '../pricing/data'
</script>

<template>
  <!--
    A page in a box: its sticky header is 4rem tall, so the plans stop below it. Sticky
    cells stick in the nearest box that scrolls, so the offset belongs to that box.
  -->
  <div class="h-[32rem] w-full overflow-y-auto rounded-lg border border-outline-variant bg-surface-container-low">
    <div class="sticky top-0 z-3 flex h-16 items-center border-b border-outline-variant bg-surface px-6 text-sm font-medium">
      Acme
    </div>
    <div class="p-6">
      <MPricingTable
        :plans="plans"
        :sections="sections"
        collapsible
        look="cards"
        :show-prices="false"
        class="[--mz-pricing-sticky-top:4rem]"
      />
    </div>
  </div>
</template>
