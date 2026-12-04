<template>
  <div class="grid w-full max-w-2xl items-start gap-6 sm:grid-cols-2">
    <MFileUpload label="Logo" description="Shown on every invoice." />
    <MFileUpload label="Logo" required error="Choose a logo first." />
    <MFileUpload label="Logo" disabled />
    <MFileUpload label="Logo" readonly multiple :model-value="[{ name: 'logo.svg', size: 4312 }, { name: 'logo-dark.svg', size: 4498 }]" />
  </div>
</template>
