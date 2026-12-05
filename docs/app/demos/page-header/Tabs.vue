<template>
  <MPageHeader title="acme.dev" description="Proxied through the edge since March." icon="language" class="w-full">
    <template #actions>
      <MButton icon="settings" variant="outlined">
        Settings
      </MButton>
    </template>
    <MTabs aria-label="Domain" model-value="overview">
      <MTab value="overview" label="Overview" />
      <MTab value="dns" label="DNS" />
      <MTab value="caching" label="Caching" />
      <MTab value="analytics" label="Analytics" />
    </MTabs>
  </MPageHeader>
</template>
