<template>
  <MList v-for="radius in ['none', 'md', 'full']" :key="radius" :item-radius="radius" class="w-48">
    <MListItem :title="radius" icon="inbox" active />
    <MListItem title="Drafts" icon="draft" />
  </MList>
</template>
