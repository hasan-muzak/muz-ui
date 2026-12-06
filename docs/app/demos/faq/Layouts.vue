<script setup lang="ts">
import { faq } from '../pricing/data'
</script>

<template>
  <div class="flex w-full flex-col gap-16">
    <MFaq layout="columns" title="Questions" :items="faq" look="plain" />
    <MFaq layout="stack" title="Still wondering?" description="The short answers." :items="faq.slice(0, 4)" look="soft" />
  </div>
</template>
