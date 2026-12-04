<template>
  <MAlert color="error" title="Deployment failed" description="The build exceeded its 15 minute limit." closable>
    <template #actions>
      <MButton variant="filled" icon="refresh">Retry</MButton>
      <MButton>View logs</MButton>
    </template>
  </MAlert>
  <MAlert variant="filled" color="error" title="Deployment failed" description="Buttons adapt to the filled container." closable>
    <template #actions>
      <MButton variant="filled" icon="refresh">Retry</MButton>
      <MButton variant="tonal">Roll back</MButton>
      <MButton>View logs</MButton>
      <MButton variant="text">Ignore</MButton>
    </template>
  </MAlert>
</template>
