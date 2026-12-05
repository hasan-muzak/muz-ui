<template>
  <MCard class="w-full max-w-2xl" framed radius="lg" variant="elevated" title="Watch the talks" description="Two days about software that writes software. Now for everyone." media-placement="start" :media-width="96">
    <template #media>
      <div class="absolute inset-0 grid place-items-center bg-primary text-on-primary [--mz-icon-size:2rem]">
        <MIcon name="play_arrow" :fill="true" />
      </div>
    </template>
    <template #actions>
      <MButton size="md">
        Watch now
      </MButton>
    </template>
  </MCard>
</template>
