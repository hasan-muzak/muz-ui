<template>
  <MList v-for="variant in ['inset', 'flush']" :key="variant" :variant="variant" bordered class="w-56">
    <MListItem :title="variant" icon="view_agenda" active />
    <MListItem title="Second" icon="star" />
    <MListItem title="Third" icon="bolt" />
  </MList>
</template>
