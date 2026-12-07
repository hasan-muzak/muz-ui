<script setup lang="ts">
import { commits } from './commits'

const data = commits()
</script>

<template>
  <MContributionGraph :data="data" label="Commits in the last year">
    <template #summary="{ text }">
      <strong>{{ text }}</strong> contributions in the last year
    </template>
  </MContributionGraph>
</template>
