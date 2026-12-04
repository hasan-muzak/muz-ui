<template>
  <div class="grid w-full max-w-sm gap-6">
    <MSlider label="Disabled" disabled :model-value="60" />
    <MSlider label="Read only" readonly :model-value="60" />
    <MSlider label="Invalid" error="Too much for this plan." :model-value="90" />
  </div>
</template>
