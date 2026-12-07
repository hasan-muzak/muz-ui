<template>
  <MCardGroup :min-width="224" class="w-full">
    <MCard title="Loading" title-variant="label">
      <MCategoryBar loading legend />
    </MCard>
    <MCard title="Empty" title-variant="label">
      <MCategoryBar :items="[]" empty-text="Nothing stored yet" />
    </MCard>
  </MCardGroup>
</template>
