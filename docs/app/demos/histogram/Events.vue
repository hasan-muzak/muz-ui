<script setup lang="ts">
const deploys = [
  '09:12',
  '09:48',
  '10:05',
  '10:07',
  '11:31',
  '13:02',
  '13:04',
  '13:09',
  '14:44',
  '16:20',
  '16:21',
  '17:55',
]
  .map(time => ({ time: `2026-12-05T${time}:00` }))
</script>

<template>
  <MHistogram
    label="Deploys"
    count-label="Deploys"
    color="tertiary"
    :data="deploys"
    :range="['2026-12-05T08:00:00', '2026-12-05T19:00:00']"
    :interval="15 * 60_000"
    :controls="false"
  />
</template>
