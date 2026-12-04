<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MNumberField label="Stacked" :model-value="5" />
    <MNumberField controls="none" label="None" :model-value="5" />
    <MNumberField controls="split" label="Split" :model-value="5" />
    <MNumberField controls="split" aria-label="Amount" size="sm" class="w-28" :min="0" :model-value="1" />
  </div>
</template>
