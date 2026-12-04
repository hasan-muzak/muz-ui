<template>
  <MSwitch
    label="One part at a time"
    checked-icon="favorite"
    color="error"
    :ui="{ label: 'font-semibold', thumb: 'shadow-elevation-3' }"
    :model-value="true"
  />
  <!-- Any size: the thumb, icons and spacing follow. -->
  <MSwitch class="[--mz-choice-size:2.75rem]" aria-label="Very large" checked-icon="check" unchecked-icon="close" :model-value="true" />
</template>
