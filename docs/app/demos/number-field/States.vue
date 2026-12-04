<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MNumberField label="Required" required />
    <MNumberField label="Read-only" readonly :model-value="12" />
    <MNumberField label="Invalid" :model-value="3" error="At least 5, please." />
    <MNumberField label="Disabled" disabled :model-value="12" />
    <MNumberField label="Loading" loading :model-value="12" />
    <MNumberField label="Clearable" clearable :model-value="12" />
  </div>
</template>
