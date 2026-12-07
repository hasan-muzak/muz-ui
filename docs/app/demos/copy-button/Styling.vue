<template>
  <div class="flex flex-wrap items-center gap-3">
    <MCopyButton value="demo_test_key_0000" label="Copy API key" :ui="{ buttonIcon: 'text-tertiary', tooltip: 'font-mono' }" />
    <MCopyButton value="npm i @badelellc/ui" variant="outlined" :ui="{ button: 'rounded-md', buttonLabel: 'font-mono' }">
      npm i @badelellc/ui
    </MCopyButton>
  </div>
</template>
