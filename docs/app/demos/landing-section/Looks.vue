<template>
  <div class="flex w-full flex-col gap-6">
    <MLandingFrame
      v-for="look in ['lined', 'plain', 'cards', 'contrast', 'soft']"
      :key="look"
      :look="look"
      color="success"
      class="overflow-hidden rounded-xl border border-outline-variant"
    >
      <MLandingSection :columns="3" pad="sm">
        <div v-for="name in ['Builds', 'Previews', 'Logs']" :key="name" class="flex flex-col gap-1">
          <span class="text-sm font-medium">{{ name }} <span class="font-normal text-muted">· {{ look }}</span></span>
          <span class="text-xs text-on-surface-variant">Cells touch with lines in lined and contrast, float as cards in cards and soft.</span>
        </div>
      </MLandingSection>
    </MLandingFrame>
  </div>
</template>
