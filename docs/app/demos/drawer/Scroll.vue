<template>
  <MDrawer title="Activity" side="bottom">
    <template #trigger>
      <MButton variant="outlined">
        Show activity
      </MButton>
    </template>
    <p v-for="n in 30" :key="n" class="py-2">
      Event {{ n }}
    </p>
    <template #actions="{ close }">
      <MButton variant="filled" @click="close">
        Done
      </MButton>
    </template>
  </MDrawer>
</template>
