<template>
  <MSwitch aria-label="Temperature" control-size="xl" :model-value="true">
    <template #thumb="{ checked }">
      <span class="text-[0.625rem] font-semibold">{{ checked ? '24°' : '–' }}</span>
    </template>
  </MSwitch>
</template>
