<template>
  <MCardGroup :columns="{ base: 1 }" class="w-full">
    <MCard title="Loading" title-variant="label">
      <MContributionGraph :data="null" loading label="Commits in the last year" />
    </MCard>
    <MCard title="Empty" title-variant="label">
      <MContributionGraph :data="[]" empty-text="No commits yet" label="Commits in the last year" />
    </MCard>
  </MCardGroup>
</template>
