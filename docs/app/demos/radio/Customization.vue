<template>
  <!-- Hide the circle when the card shows the selection. -->
  <MProvider :defaults="{ MRadio: { ui: { control: 'hidden', text: 'text-center' } } }">
    <MRadioGroup aria-label="Size" class="w-full max-w-xs" variant="card" size="sm" :columns="3" model-value="m">
      <MRadio value="s" label="S" />
      <MRadio value="m" label="M" />
      <MRadio value="l" label="L" />
    </MRadioGroup>
  </MProvider>
</template>
