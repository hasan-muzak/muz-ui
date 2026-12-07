<template>
  <MMenu
    :items="[
      { title: 'Profile', icon: 'person' },
      { title: 'Billing', icon: 'credit_card', description: 'Plan and invoices' },
      { type: 'divider' },
      { title: 'Sign out', icon: 'logout' },
    ]"
    :ui="{
      root: 'min-w-56 rounded-lg',
      header: 'text-on-surface-variant',
      itemTitle: 'font-medium',
      itemIcon: 'text-primary',
      itemDescription: 'text-tertiary',
    }"
  >
    <template #trigger>
      <MButton variant="outlined" trailing-icon="arrow_drop_down">
        Styled menu
      </MButton>
    </template>
    <template #header>
      Signed in as Ada
    </template>
  </MMenu>
</template>
