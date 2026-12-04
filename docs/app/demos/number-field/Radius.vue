<template>
  <div class="grid w-full max-w-xs gap-4">
    <MNumberField radius="none" label="none" :model-value="12" />
    <MNumberField radius="lg" label="lg" :model-value="12" />
    <MNumberField radius="full" controls="split" label="full" :model-value="12" />
  </div>
</template>
