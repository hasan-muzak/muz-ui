<script setup lang="ts">
import { commits } from './commits'

const data = commits()
</script>

<template>
  <div class="flex flex-col gap-6">
    <MContributionGraph :data="data" color="primary" :levels="6" label="Commits, six levels" />
    <MContributionGraph :data="data" color="tertiary" :thresholds="[1, 4, 8]" less-label="0" more-label="8+" label="Commits, three levels from fixed values" />
  </div>
</template>
