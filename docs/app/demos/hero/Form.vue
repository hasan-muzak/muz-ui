<script setup lang="ts">
const url = ref('https://example.com')
</script>

<template>
  <MLandingFrame class="w-full overflow-hidden rounded-xl border border-outline-variant">
    <MHero title="Turn any page into clean data" description="Paste an address and see what comes back." background="dots" :guides="4">
      <template #form>
        <form class="flex gap-2" @submit.prevent>
          <MTextField v-model="url" aria-label="Address" leading-icon="link" class="grow" />
          <MButton type="submit">
            Run
          </MButton>
        </form>
      </template>
      <template #logos>
        <div class="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-medium text-muted">
          <span>Ada Labs</span>
          <span>Hopper & Co</span>
          <span>example.com</span>
          <span>Acme</span>
        </div>
      </template>
    </MHero>
  </MLandingFrame>
</template>
