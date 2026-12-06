<template>
  <div class="flex w-full flex-col gap-12">
    <MSectionHeader eyebrow="Platform" title="Everything between git push and a page that loads" description="Builds, previews, a network and the numbers to watch it by, in one place.">
      <template #actions>
        <MButton>Start for free</MButton>
        <MButton variant="text" trailing-icon="arrow_forward">
          See how
        </MButton>
      </template>
    </MSectionHeader>
    <MSectionHeader eyebrow="Pricing" title="Free until it matters" description="Pay for what you use once your app grows." align="center" />
    <MSectionHeader eyebrow="Inference" title="Reserved throughput, discounted batches" description="Reserve what a workflow needs, or send batches that run when there is room." layout="split">
      <template #actions>
        <MButton variant="outlined" trailing-icon="arrow_forward">
          Compare options
        </MButton>
      </template>
    </MSectionHeader>
  </div>
</template>
