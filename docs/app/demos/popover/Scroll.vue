<template>
  <MPopover title="Time zone" size="sm">
    <template #trigger>
      <MButton variant="outlined">
        Time zones
      </MButton>
    </template>
    <p v-for="n in 24" :key="n" class="py-1">
      UTC {{ n - 12 }}
    </p>
    <template #actions="{ close }">
      <MButton @click="close">
        Done
      </MButton>
    </template>
  </MPopover>
</template>
