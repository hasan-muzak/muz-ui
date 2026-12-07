<template>
  <div class="w-full overflow-hidden rounded-md border border-outline-variant">
    <!-- `menu…` are the parts of the menu button, which shows when it is in a layout with a drawer. -->
    <MAppBar
      title="Invoices"
      :ui="{
        root: 'border-b border-outline-variant',
        title: 'font-semibold text-primary',
        menuIcon: 'text-primary',
      }"
    >
      <template #actions>
        <MButton variant="text" icon="search" aria-label="Search" />
      </template>
    </MAppBar>
  </div>
</template>
