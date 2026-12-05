<template>
  <div class="flex flex-wrap items-center gap-6">
    <span class="inline-flex items-center gap-1 font-mono text-xs">
      sk_live_51Hx9Q…lo2C
      <MCopyButton value="sk_live_51Hx9Q2eZvKYlo2C4kQ" label="Copy API key" />
    </span>
    <MCopyButton value="https://acme.dev/join/8f3k" variant="outlined" size="md">
      <template #default="{ copied }">
        {{ copied ? 'Copied' : 'Copy link' }}
      </template>
    </MCopyButton>
    <MCopyButton value="npm install @acme/sdk" variant="tonal" label="Copy command" />
  </div>
</template>
