<template>
  <MList class="w-64 gap-1 p-0">
    <MListItem
      v-for="title in ['Overview', 'Reports', 'Exports']"
      :key="title"
      :title="title"
      :active="title === 'Reports'"
      class="rounded-none border-s-2 border-outline-variant bg-transparent data-active:border-primary"
      :ui="{ title: 'font-medium', action: 'ps-4' }"
    />
  </MList>
</template>
