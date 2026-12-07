<template>
  <div class="flex flex-wrap items-end gap-8">
    <MGauge :value="48" :angle="120" label="120°" />
    <MGauge :value="48" label="180°" />
    <MGauge :value="48" :angle="240" label="240°" />
    <MGauge :value="48" :angle="300" label="300°" />
  </div>
</template>
