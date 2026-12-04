<template>
  <div class="w-full overflow-hidden rounded-lg border border-outline-variant">
    <MAlert banner variant="filled" color="primary" icon="campaign" layout="inline" size="sm" description="Our status page has moved." closable>
      <template #actions>
        <MButton trailing-icon="arrow_forward">See the new page</MButton>
      </template>
    </MAlert>
    <div class="p-6 text-xs text-on-surface-variant">Page content</div>
  </div>
</template>
