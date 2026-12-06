<script setup lang="ts">
import { plans, sections } from '../pricing/data'
</script>

<template>
  <!-- A sticky header of the page is 4rem tall here, so the plans stop below it. -->
  <MPricingTable
    :plans="plans"
    :sections="sections"
    collapsible
    look="cards"
    :show-prices="false"
    class="w-full [--mz-pricing-sticky-top:4rem]"
  />
</template>
