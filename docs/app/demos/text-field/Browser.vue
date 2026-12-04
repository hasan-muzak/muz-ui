<script setup lang="ts">
import { ref } from 'vue'

const sent = ref(false)
</script>

<template>
  <form class="grid w-full max-w-xs gap-4" @submit.prevent="sent = true">
    <MTextField name="email" type="email" label="Email" required />
    <MTextField name="slug" label="Subdomain" required minlength="3" pattern="[a-z0-9\-]+" title="Small letters, numbers and dashes" />
    <div class="flex gap-2">
      <MButton type="submit">
        Continue
      </MButton>
      <MButton type="reset" variant="text" @click="sent = false">
        Reset
      </MButton>
    </div>
    <p v-if="sent" class="text-body-sm text-success">
      Sent
    </p>
  </form>
</template>
