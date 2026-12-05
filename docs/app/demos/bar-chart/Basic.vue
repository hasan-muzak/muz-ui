<script setup lang="ts">
const data = [
  212,
  241,
  198,
  276,
  305,
  164,
  132,
  228,
  259,
  247,
  291,
  334,
  181,
  148,
].map((orders, day) => ({
  date: new Date(Date.UTC(2026, 10, 22 + day)).toISOString().slice(0, 10),
  orders,
}))
</script>

<template>
  <MBarChart
    label="Orders per day"
    :data="data"
    x="date"
    series="orders"
  />
</template>
