<template>
  <div class="grid w-full max-w-sm gap-6">
    <MDivider />
    <MDivider :ui="{ root: '[--mz-divider-opacity:0.5]' }" />
    <MDivider :ui="{ root: '[--mz-divider-opacity:0.25]' }" />
    <MDivider label="or" :ui="{ root: '[--mz-divider-opacity:0.5]', label: 'font-medium text-primary uppercase' }" />
  </div>
</template>
