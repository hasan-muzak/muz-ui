<template>
  <MGauge
    :value="68"
    :angle="270"
    :target="80"
    label="Quota used"
    size="lg"
    :ui="{
      track: 'stroke-primary/10',
      bar: '[stroke-linecap:butt]',
      target: 'stroke-error',
      value: 'font-bold',
      label: 'uppercase tracking-wide',
    }"
  />
</template>
