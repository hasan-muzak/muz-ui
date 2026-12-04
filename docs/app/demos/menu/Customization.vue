<template>
  <MMenu class="w-64" radius="lg" variant="inset" item-radius="md" :ui="{ viewport: 'p-2' }">
    <template #trigger>
      <MButton icon="add">
        Create
      </MButton>
    </template>
    <MListItem title="Document" description="Write together" icon="article" :ui="{ leading: 'rounded-sm bg-tone-tint p-1.5' }" />
    <MListItem title="Spreadsheet" description="Numbers and formulas" icon="table" color="success" :ui="{ leading: 'rounded-sm bg-tone-tint p-1.5' }" />
  </MMenu>
</template>
