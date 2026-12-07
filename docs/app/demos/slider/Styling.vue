<template>
  <MSlider
    label="Volume"
    show-value
    :model-value="40"
    :marks="[0, 50, 100]"
    class="w-full max-w-sm"
    :ui="{ thumb: 'rounded-sm', value: 'font-semibold text-primary', mark: 'bg-tertiary' }"
  />
</template>
