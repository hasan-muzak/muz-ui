<template>
  <MCardGroup class="w-full max-w-3xl" :min-width="260">
    <MCard title="Top" description="A picture from edge to edge.">
      <template #media>
        <div class="h-28 bg-linear-to-br from-primary to-tertiary" />
      </template>
    </MCard>
    <MCard title="Start" description="Beside the text, and above it where there is no room." media-placement="start" :media-width="112">
      <template #media>
        <div class="absolute inset-0 bg-linear-to-br from-primary to-tertiary" />
      </template>
      <MButton size="sm" variant="tonal">
        Watch
      </MButton>
    </MCard>
  </MCardGroup>
</template>
