<template>
  <div class="grid w-full max-w-lg grid-cols-2 items-end gap-x-4 gap-y-5">
    <MNumberField size="sm" label="Small" :model-value="12" />
    <MNumberField size="sm" controls="split" aria-label="Small" :model-value="12" />
    <MNumberField size="md" label="Medium" :model-value="12" />
    <MNumberField size="md" controls="split" aria-label="Medium" :model-value="12" />
    <MNumberField size="lg" label="Large" :model-value="12" />
    <MNumberField size="lg" controls="split" aria-label="Large" :model-value="12" />
  </div>
</template>
