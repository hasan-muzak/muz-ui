<template>
  <MAlert icon="rocket_launch" title="Custom icon" />
  <MAlert :icon="false" title="No icon" description="Say the severity in words when there is no icon." />
  <MAlert title="Importing contacts" description="1,204 of 3,000">
    <template #icon>
      <MIcon name="progress_activity" class="animate-spin motion-reduce:animate-none" />
    </template>
  </MAlert>
</template>
