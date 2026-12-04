<template>
  <MList bordered class="w-48">
    <MListItem title="Bordered" icon="inbox" />
    <MListItem title="Drafts" icon="draft" />
  </MList>
  <MList :elevation="2" radius="lg" class="w-48">
    <MListItem title="Elevated" icon="inbox" />
    <MListItem title="Drafts" icon="draft" />
  </MList>
</template>
