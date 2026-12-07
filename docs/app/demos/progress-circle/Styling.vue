<template>
  <div class="flex flex-wrap items-center gap-6">
    <MProgressCircle :value="72" size="lg" show-value :ui="{ track: 'stroke-tertiary', bar: 'stroke-tertiary', content: 'font-bold text-tertiary' }" />
    <MProgressCircle size="lg" :ui="{ track: 'opacity-0', bar: '[stroke-linecap:butt]' }" />
  </div>
</template>
