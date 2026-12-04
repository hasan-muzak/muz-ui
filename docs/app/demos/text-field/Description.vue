<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField label="Subdomain" description="Letters, numbers and dashes." />
    <MTextField label="API token">
      <template #description>
        Find it in your <a href="#description">account settings</a>.
      </template>
    </MTextField>
  </div>
</template>
