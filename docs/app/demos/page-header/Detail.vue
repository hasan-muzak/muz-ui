<script setup lang="ts">
const breadcrumb = [
  { label: 'Billing', href: '#billing' },
  { label: 'Invoices', href: '#invoices' },
  { label: 'INV-2041' },
]
</script>

<template>
  <MPageHeader
    title="INV-2041"
    description="Acme Corporation · Due on 12 January"
    :breadcrumb="breadcrumb"
    back="#invoices"
    back-label="Back to invoices"
    class="w-full"
  >
    <template #meta>
      <MBadge label="Paid" color="success" />
    </template>
    <template #actions>
      <MButton variant="text" icon="more_horiz" aria-label="More" />
      <MButton variant="outlined" icon="print">
        Print
      </MButton>
    </template>
  </MPageHeader>
</template>
