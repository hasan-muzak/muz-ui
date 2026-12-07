<template>
  <MPageHeader
    title="Invoices"
    description="Everything billed this year, newest first."
    icon="receipt_long"
    back="#"
    :breadcrumb="[{ label: 'Billing', href: '#' }, { label: 'Invoices' }]"
    class="w-full"
    :ui="{
      root: 'border-b border-outline-variant pb-4',
      title: 'font-semibold',
      iconSymbol: 'text-primary',
      breadcrumbLink: 'text-on-surface-variant',
      backIcon: 'text-primary',
    }"
  >
    <template #actions>
      <MButton icon="add">
        New invoice
      </MButton>
    </template>
  </MPageHeader>
</template>
