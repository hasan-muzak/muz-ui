<template>
  <MStepper
    class="max-w-xl"
    readonly
    stacked
    complete-color="success"
    aria-label="Order"
    :model-value="2"
    :steps="[
      { label: 'Ordered', icon: 'receipt_long', description: '3 Dec' },
      { label: 'Packed', icon: 'package_2', description: '4 Dec' },
      { label: 'On its way', icon: 'local_shipping' },
      { label: 'Delivered', icon: 'home' },
    ]"
  />
</template>
