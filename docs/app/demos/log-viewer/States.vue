<template>
  <div class="grid w-full gap-4 md:grid-cols-3">
    <MCard flush>
      <MLogViewer title="Loading" loading :height="240" :configurable="false" :jump-button="false" :severity-filter="false" />
    </MCard>
    <MCard flush>
      <MLogViewer title="Empty" :entries="[]" empty-description="Nothing matches in the last hour." :height="240" :configurable="false" :jump-button="false" :severity-filter="false" />
    </MCard>
    <MCard flush>
      <MLogViewer title="Error" error="Could not reach the logging service" :height="240" :configurable="false" :jump-button="false" :severity-filter="false">
        <template #empty-actions>
          <MButton variant="outlined" size="sm" icon="refresh">
            Try again
          </MButton>
        </template>
      </MLogViewer>
    </MCard>
  </div>
</template>
