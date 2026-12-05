<template>
  <div class="w-full overflow-hidden rounded-md border border-outline-variant">
    <MAppBar>
      <template #leading>
        <MButton variant="text" icon="arrow_back" aria-label="Back" class="-ms-2" />
      </template>
      <MBreadcrumb :items="[{ label: 'Customers' }, { label: 'Grace Hopper' }]" />
      <template #actions>
        <MButton variant="tonal" size="sm" icon="edit">
          Edit
        </MButton>
      </template>
    </MAppBar>
  </div>
</template>
