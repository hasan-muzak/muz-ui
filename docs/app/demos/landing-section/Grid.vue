<template>
  <MLandingFrame class="w-full overflow-hidden rounded-xl border border-outline-variant">
    <MLandingSection :columns="4" divider="both">
      <div class="flex min-h-48 flex-col justify-end gap-1 @2xl/section:col-span-2 @2xl/section:row-span-2">
        <span class="text-lg font-medium">Previews for every branch</span>
        <span class="text-sm text-on-surface-variant">Two columns and two rows wide.</span>
      </div>
      <div class="flex flex-col gap-1">
        <span class="text-3xl font-medium tracking-tight">40</span>
        <span class="text-sm text-on-surface-variant">regions</span>
      </div>
      <div class="flex flex-col gap-1">
        <span class="text-3xl font-medium tracking-tight">84 ms</span>
        <span class="text-sm text-on-surface-variant">P95 latency</span>
      </div>
      <div class="text-sm text-on-surface-variant @2xl/section:col-span-2">
        Two columns wide. Every corner has a mark, also where a cell spans.
      </div>
    </MLandingSection>
  </MLandingFrame>
</template>
