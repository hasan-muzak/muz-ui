<template>
  <div class="grid w-full max-w-sm gap-6">
    <MSlider :track-size="2" :thumb-size="12" aria-label="Thin" :model-value="60" />
    <MSlider :track-size="10" :thumb-size="20" aria-label="Thick" :model-value="60" />
    <MSlider :track-size="6" :thumb-size="16" :thumb-width="28" aria-label="Long thumb" :model-value="60" />
    <MSlider variant="bar" :track-size="28" :thumb-size="28" :thumb-width="6" aria-label="As tall as the line" :model-value="60" />
    <MSlider radius="xs" aria-label="Square" :model-value="60" />
  </div>
</template>
