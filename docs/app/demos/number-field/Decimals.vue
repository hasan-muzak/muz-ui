<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MNumberField label="Whole numbers" :model-value="3" />
    <MNumberField label="2 decimals" :decimals="2" :model-value="3.5" />
    <MNumberField label="In steps of 0.25" :step="0.25" :model-value="1.25" />
    <MNumberField label="Always 2 decimals" :decimals="2" :format="{ minimumFractionDigits: 2 }" :model-value="3.5" />
  </div>
</template>
