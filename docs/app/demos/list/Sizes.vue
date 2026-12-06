<template>
  <MList v-for="size in ['xs', 'sm', 'md', 'lg', 'xl']" :key="size" :size="size" class="w-52">
    <MListItem :title="`Size ${size}`" icon="inbox" trailing="4" active />
    <MListItem title="With more" description="A second line" icon="star" />
    <MListItem title="Archive" icon="archive" />
  </MList>
</template>
