<script setup lang="ts">
const samples = [
  { lang: 'vue-html', code: `<MButton variant="tonal" :loading="saving" @click="save">\n  Save\n</MButton>` },
  { lang: 'css', code: `@import "tailwindcss";\n@import "@muz/ui";\n@import "@muz/ui/material";` },
  { lang: 'json', code: `{ "name": "my-saas", "private": true }` },
  { lang: 'bash', code: `pnpm add @muz/ui` },
]
</script>

<template>
  <div class="grid w-full gap-3">
    <MCodeBlock v-for="sample in samples" :key="sample.lang" :code="sample.code" :lang="sample.lang" :filename="sample.lang" />
  </div>
</template>
