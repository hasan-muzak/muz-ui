<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
</script>

<template>
  <div class="grid w-full max-w-xl gap-3">
    <MCard title="Quick wins" description="What agents look for first." collapsible flush divided>
      <MList variant="flush" divided>
        <MListItem title="A map of the website" icon="check_circle" trailing="High impact" />
        <MListItem title="Rules for robots" icon="check_circle" />
        <MListItem title="Pages as Markdown" icon="radio_button_unchecked" />
      </MList>
    </MCard>
    <MCard v-model:open="open" title="Recommendations" layout="layered" collapsible>
      Turn on image compression. It makes the start page 40% smaller.
      <template #actions>
        <MBadge label="1" />
      </template>
    </MCard>
  </div>
</template>
