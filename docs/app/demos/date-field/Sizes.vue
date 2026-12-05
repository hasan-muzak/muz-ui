<template>
  <div class="mx-auto w-full grid max-w-2xl gap-6 sm:grid-cols-3">
    <MDateField v-for="size in ['sm', 'md', 'lg']" :key="size" :size="size" :label="size" model-value="2026-12-17" />
    <MDateField label="Disabled" disabled model-value="2026-12-17" />
    <MDateField label="Read only" readonly model-value="2026-12-17" />
    <MDateField label="Error" error="This day is a holiday" model-value="2026-12-25" />
    <MDateField label="Only typed" :picker="false" />
    <MDateField label="Underlined" variant="underlined" icon="event" />
    <MDateField label="Opens anywhere" open-on-press label-placement="top" />
  </div>
</template>
