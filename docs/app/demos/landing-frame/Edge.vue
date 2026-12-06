<template>
  <div class="flex w-full flex-col gap-4">
    <MLandingFrame v-for="edge in (['dots', 'hatch'] as const)" :key="edge" :edge="edge" color="tertiary" width="32rem" class="w-full overflow-hidden rounded-xl border border-outline-variant">
      <MLandingSection pad="sm">
        <code class="text-xs">edge="{{ edge }}"</code>
      </MLandingSection>
      <MLandingSection pad="sm">
        <p class="text-sm text-on-surface-variant">
          The strip is outside the rails, where the window is wider than the page.
        </p>
      </MLandingSection>
    </MLandingFrame>
  </div>
</template>
