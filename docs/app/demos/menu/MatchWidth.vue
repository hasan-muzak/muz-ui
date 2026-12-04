<template>
  <MMenu match-width :items="[{ title: 'Production', icon: 'public' }, { title: 'Preview', icon: 'visibility' }]">
    <template #trigger>
      <MButton variant="outlined" class="w-72" trailing-icon="unfold_more">
        Choose an environment
      </MButton>
    </template>
  </MMenu>
</template>
