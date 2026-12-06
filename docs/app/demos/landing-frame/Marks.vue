<template>
  <MLandingFrame class="w-full overflow-hidden rounded-xl border border-outline-variant" :guides="4">
    <MLandingSection v-for="mark in ['plus', 'square', 'dot', 'circle', 'diamond', 'none']" :key="mark" :mark="mark" pad="sm">
      <code class="text-xs">mark="{{ mark }}"</code>
    </MLandingSection>
    <MLandingSection mark="plus" lines="page" pad="sm">
      <code class="text-xs">lines="page"</code>
    </MLandingSection>
  </MLandingFrame>
</template>
