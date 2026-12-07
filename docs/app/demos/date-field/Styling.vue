<template>
  <!-- Open the panel: calendarDay reaches each day of the calendar inside. -->
  <MDateField
    label="Due"
    model-value="2026-12-17"
    class="w-full max-w-60"
    :ui="{ input: 'font-semibold', panel: 'rounded-2xl', calendarDay: 'rounded-md', calendarTitleText: 'text-primary' }"
  />
</template>
