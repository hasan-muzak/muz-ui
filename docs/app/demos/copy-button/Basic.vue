<template>
  <div class="flex flex-wrap items-center gap-6">
    <span class="inline-flex items-center gap-1 font-mono text-xs">
      demo_live_…0000
      <MCopyButton value="demo_live_key_0000" label="Copy API key" />
    </span>
    <MCopyButton value="https://acme.dev/join/8f3k" variant="outlined" size="md">
      <template #default="{ copied }">
        {{ copied ? 'Copied' : 'Copy link' }}
      </template>
    </MCopyButton>
    <MCopyButton value="npm install @acme/sdk" variant="tonal" label="Copy command" />
  </div>
</template>
