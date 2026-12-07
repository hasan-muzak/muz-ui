<template>
  <MMetric
    class="w-full max-w-64"
    title="Total requests"
    :value="1012"
    :previous="1681"
    info="Every request that reached the edge, also those from the cache."
    :ui="{
      title: 'font-semibold text-on-surface',
      header: 'pb-1',
      value: 'font-semibold',
      changeIcon: 'hidden',
      changeTooltip: 'font-mono',
      info: 'text-primary',
    }"
  />
</template>
