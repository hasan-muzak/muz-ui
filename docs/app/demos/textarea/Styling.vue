<template>
  <!-- The mirror measures the text, so it takes the same font as the input. -->
  <MTextarea
    label="Notes"
    counter
    class="w-full max-w-sm"
    model-value="Same font in both, so the height fits."
    :ui="{ input: 'font-mono', mirror: 'font-mono', counter: 'font-medium text-primary' }"
  />
</template>
