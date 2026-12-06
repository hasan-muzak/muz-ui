<template>
  <MCta
    class="w-full"
    layout="split"
    look="cards"
    title="Start building with live data"
    description="Search, scrape and enrich with one API, and bring the results straight into your product."
    :actions="[{ label: 'Get an API key', href: '#cta' }, { label: 'Read the docs', href: '#cta' }]"
  >
    <template #aside>
      <div class="flex flex-col items-center gap-2 rounded-2xl border border-outline-variant bg-background p-8 text-center">
        <span class="font-[family-name:var(--mz-font-display,var(--font-sans))] text-5xl font-medium tracking-tight text-tone">1,000</span>
        <span class="text-sm font-medium">free requests</span>
        <span class="text-xs text-on-surface-variant">Every month, on every plan.</span>
      </div>
    </template>
  </MCta>
</template>
