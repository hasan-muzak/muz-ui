<template>
  <MDrawer title="Filters" description="Narrow down the list.">
    <template #trigger>
      <MButton icon="tune">
        Filters
      </MButton>
    </template>
    Status, owner and date go here.
    <template #actions="{ close }">
      <MButton @click="close">
        Reset
      </MButton>
      <MButton variant="filled" @click="close">
        Apply
      </MButton>
    </template>
  </MDrawer>
</template>
