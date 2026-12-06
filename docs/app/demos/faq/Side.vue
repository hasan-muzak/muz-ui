<script setup lang="ts">
import { faq } from '../pricing/data'
</script>

<template>
  <MFaq
    title="Frequently asked questions"
    description="Everything about plans, billing and limits. Something missing?"
    :items="faq"
    structured-data
    class="w-full"
  >
    <template #aside>
      <MButton variant="outlined" to="#support">
        Ask us
      </MButton>
    </template>
  </MFaq>
</template>
