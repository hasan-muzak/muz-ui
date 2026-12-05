<script setup lang="ts">
import { ref } from 'vue'

const sent = ref<string[]>()

function onSubmit(event: Event) {
  const data = new FormData(event.target as HTMLFormElement)
  sent.value = data.getAll('cv').map(file => (file as File).name)
}
</script>

<template>
  <form class="grid w-full max-w-md gap-4" @submit.prevent="onSubmit">
    <MFileField name="cv" required label="CV" accept=".pdf,.docx" />
    <div class="flex items-center gap-2">
      <MButton type="submit">
        Send
      </MButton>
      <MButton type="reset" variant="text">
        Reset
      </MButton>
      <span v-if="sent" class="text-xs">Sent: {{ sent.join(', ') }}</span>
    </div>
  </form>
</template>
