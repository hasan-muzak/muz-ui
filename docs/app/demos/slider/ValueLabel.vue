<template>
  <div class="grid w-full max-w-sm gap-8 py-6">
    <MSlider value-label="always" aria-label="Above" :model-value="30" />
    <MSlider value-label="always" value-placement="bottom" aria-label="Below" :model-value="60" />
    <div class="flex justify-center gap-24">
      <MSlider value-label="always" orientation="vertical" aria-label="Left" :model-value="30" />
      <MSlider value-label="always" value-placement="right" orientation="vertical" aria-label="Right" :model-value="60" />
    </div>
  </div>
</template>
