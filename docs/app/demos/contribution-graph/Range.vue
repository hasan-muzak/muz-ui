<script setup lang="ts">
import { commits } from './commits'

const data = commits('2026-12-31', 400)
</script>

<template>
  <MContributionGraph
    :data="data"
    from="2026-01-01"
    to="2026-12-31"
    :first-day="1"
    label="Commits in 2026"
  >
    <template #summary="{ text }">
      <strong>{{ text }}</strong> contributions in 2026
    </template>
  </MContributionGraph>
</template>
