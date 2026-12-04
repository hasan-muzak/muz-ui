<template>
  <div class="grid w-full max-w-xs gap-4">
    <MNumberField label="From 1 to 10" :min="1" :max="10" :model-value="10" description="Type 50 and leave the field." />
    <MNumberField label="In steps of 5" :step="5" :model-value="20" description="You can type 7." />
  </div>
</template>
