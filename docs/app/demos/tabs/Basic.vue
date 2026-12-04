<template>
  <MTabs class="w-full max-w-md" aria-label="Project">
    <MTab value="overview" label="Overview" />
    <MTab value="deployments" label="Deployments" />
    <MTab value="settings" label="Settings" />

    <template #panels>
      <MTabPanel value="overview">
        Everything is running. The last change was 2 hours ago.
      </MTabPanel>
      <MTabPanel value="deployments">
        12 deployments this week.
      </MTabPanel>
      <MTabPanel value="settings">
        Name, region and who has access.
      </MTabPanel>
    </template>
  </MTabs>
</template>
