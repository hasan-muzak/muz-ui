<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <MSnackbar
      title="Report ready"
      description="Sales by region, November."
      icon="description"
      :action="[{ label: 'Open' }]"
      closable
      :ui="{
        root: 'rounded-lg',
        title: 'text-base',
        icon: 'text-inverse-primary',
        action: 'font-bold',
        actionLabel: 'uppercase tracking-wide',
        closeIcon: 'text-inverse-primary',
      }"
    />
    <MSnackbar title="Uploading" loading :ui="{ spinnerArc: 'text-tertiary' }" />
  </div>
</template>
