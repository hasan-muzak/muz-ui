<template>
  <div class="flex flex-wrap justify-center gap-6">
    <MCalendar week-numbers outside-days bordered model-value="2026-12-17" :first-day="1" />
    <MCalendar weekdays="narrow" bordered model-value="2026-12-17" :first-day="0" />
  </div>
</template>
