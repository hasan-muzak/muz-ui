<template>
  <div class="flex w-full flex-col gap-6">
    <MLandingFrame
      v-for="look in ['lined', 'plain', 'cards', 'contrast', 'soft']"
      :key="look"
      :look="look"
      color="info"
      class="overflow-hidden rounded-xl border border-outline-variant"
    >
      <MHero :announcement="`look=&quot;${look}&quot;`" title="Ship the web app, not the servers" description="One hero, five looks: lines, space, cards, contrast and soft tints." size="md" divider="none">
        <template #actions>
          <MButton>Start for free</MButton>
          <MButton variant="outlined">
            Book a demo
          </MButton>
        </template>
      </MHero>
    </MLandingFrame>
  </div>
</template>
