<template>
  <MLandingFrame class="w-full overflow-hidden rounded-xl border border-outline-variant">
    <MLandingSection pad="sm">
      <MSectionHeader eyebrow="Acme" title="A page between two rails" description="Each section draws a line across and a mark where it meets a rail." />
    </MLandingSection>
    <MLandingSection :columns="3">
      <p v-for="n in 3" :key="n" class="text-sm text-on-surface-variant">
        Cell {{ n }}
      </p>
    </MLandingSection>
    <MLandingSection pad="sm" background="hatch" divider="both" />
  </MLandingFrame>
</template>
