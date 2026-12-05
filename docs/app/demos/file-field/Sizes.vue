<template>
  <div class="grid w-full max-w-2xl items-start gap-6 sm:grid-cols-3">
    <MFileField v-for="size in ['sm', 'md', 'lg']" :key="size" :size="size" :label="size" multiple :model-value="[{ name: 'Contract.pdf', size: 184_320 }]" />
    <MFileField v-for="size in ['sm', 'md', 'lg']" :key="size" :size="size" :label="size" :model-value="{ name: 'Contract.pdf', size: 184_320 }" />
    <MFileField label="Disabled" disabled :model-value="{ name: 'Contract.pdf', size: 184_320 }" />
    <MFileField label="Read only" readonly :model-value="{ name: 'Contract.pdf', size: 184_320 }" />
    <MFileField label="Error" error="We need a signature" :model-value="{ name: 'Contract.pdf', size: 184_320 }" />
  </div>
</template>
