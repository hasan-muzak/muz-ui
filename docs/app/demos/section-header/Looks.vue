<template>
  <div class="flex w-full flex-col gap-10">
    <MSectionHeader
      v-for="look in ['lined', 'plain', 'cards', 'contrast', 'soft']"
      :key="look"
      :look="look"
      :eyebrow="look"
      color="info"
      size="sm"
      title="Logs that read like a story"
      description="Every request, build and rollback in one timeline."
    />
  </div>
</template>
