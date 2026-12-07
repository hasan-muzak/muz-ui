<template>
  <div class="flex flex-wrap items-end gap-8">
    <MGauge :value="62" label="CPU" :format="{ style: 'unit', unit: 'percent' }" />
    <MGauge :value="3.4" :max="8" label="Memory" :format="{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }" :color="2" show-limits />
    <MGauge :value="184" :max="500" label="p95 latency" :format="{ style: 'unit', unit: 'millisecond', unitDisplay: 'narrow' }" color="success" />
  </div>
</template>
