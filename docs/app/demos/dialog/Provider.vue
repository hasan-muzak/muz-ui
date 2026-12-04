<template>
  <MProvider scheme="dark" :tokens="{ 'color-primary': '#7dd3fc', 'color-on-primary': '#082f49' }">
    <div class="rounded-md bg-surface p-4">
      <MDialog title="Still dark" description="Rendered at the end of the page, with the settings from here.">
        <template #trigger>
          <MButton>Open from a dark area</MButton>
        </template>
        <template #actions="{ close }">
          <MButton variant="filled" @click="close">
            Close
          </MButton>
        </template>
      </MDialog>
    </div>
  </MProvider>
</template>
