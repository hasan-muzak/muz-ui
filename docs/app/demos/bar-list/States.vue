<template>
  <MCardGroup :min-width="224" class="w-full">
    <MCard title="Loading" title-variant="label">
      <MBarList loading />
    </MCard>
    <MCard title="Empty" title-variant="label">
      <MBarList :items="[]" empty-text="No requests yet" />
    </MCard>
  </MCardGroup>
</template>
