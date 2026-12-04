<template>
  <MTagGroup
    aria-label="Reviewers"
    size="lg"
    :tags="[{ label: 'Ada', role: 'Owner' }, { label: 'Grace', role: 'Editor' }]"
  >
    <template #tag="{ tag }">
      <MTag variant="outlined" :name="String(tag.role)" :label="tag.label" />
    </template>
  </MTagGroup>
</template>
