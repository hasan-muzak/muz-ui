<template>
  <div class="flex flex-wrap items-start justify-center gap-6">
    <MCalendar v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" bordered model-value="2026-12-17" />
    <MCalendar :ui="{ day: 'text-[0.9375rem]' }" bordered model-value="2026-12-17" />
    <MCalendar radius="sm" color="tertiary" bordered model-value="2026-12-17" />
    <MCalendar readonly bordered model-value="2026-12-17" />
    <MCalendar disabled bordered model-value="2026-12-17" />
  </div>
</template>
