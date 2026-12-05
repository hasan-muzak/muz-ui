<script setup lang="ts">
import { ref } from 'vue'

const sent = ref('')
function save(data: FormData) {
  sent.value = `${data.get('company')} in ${data.get('city')}`
}
</script>

<template>
  <MForm class="w-full max-w-xs" @submit="save">
    <MTextField name="company" label="Company" required />
    <MTextField name="city" label="City" required minlength="2" />
    <div class="flex items-center gap-2">
      <MButton type="submit">
        Save
      </MButton>
      <MButton type="reset" variant="text">
        Clear
      </MButton>
    </div>
    <p v-if="sent" class="text-xs text-on-surface-variant">
      {{ sent }}
    </p>
  </MForm>
</template>
