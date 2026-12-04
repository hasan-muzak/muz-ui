<template>
  <div class="grid w-full max-w-xs gap-4">
    <MNumberField label="Price" :ui="{ input: 'text-end' }" controls="none" :format="{ style: 'currency', currency: 'USD' }" :model-value="99" />
    <MNumberField label="Quiet buttons" :ui="{ steps: 'opacity-0 transition-opacity motion-150 group-hover/box:opacity-100 group-focus-within/box:opacity-100' }" :model-value="99" />
  </div>
</template>
