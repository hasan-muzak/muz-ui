<template>
  <div class="flex flex-wrap items-end gap-8">
    <MGauge :value="4.6" :max="5" :angle="240" :color="3" label="Rating">
      <template #default="{ text }">
        {{ text }}<span class="text-[0.5em] text-on-surface-variant">/5</span>
      </template>
    </MGauge>
    <MGauge :value="87" :angle="240" color="success" value-text="Good" label="Health score">
      <template #label="{ value }">
        Health score · {{ value }}
      </template>
    </MGauge>
  </div>
</template>
