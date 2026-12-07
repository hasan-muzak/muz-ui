<template>
  <div class="grid w-full max-w-2xl items-start gap-6 sm:grid-cols-2">
    <!-- `button*` reaches the Browse button, `fileIcon*` the icon of a file, `removeButton*` its remove button. -->
    <MFileUpload
      label="Documents"
      multiple
      :model-value="[{ name: 'contract.pdf', size: 182340 }, { name: 'figures.xlsx', size: 48211 }]"
      :ui="{
        zone: 'border-primary',
        buttonLabel: 'font-semibold',
        name: 'text-primary',
        fileIconFormat: 'tracking-wide',
        removeButtonIcon: 'text-error',
      }"
    />
    <div class="flex flex-wrap items-center gap-3">
      <MFileIcon name="report.pdf" size="xl" :ui="{ format: 'font-bold' }" />
      <MFileIcon name="data.csv" size="xl" :ui="{ paper: 'opacity-80' }" />
    </div>
  </div>
</template>
