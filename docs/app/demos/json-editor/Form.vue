<script setup lang="ts">
import { ref } from 'vue'

const sent = ref('')
function send(data: FormData) {
  sent.value = String(data.get('config'))
}
</script>

<template>
  <MForm class="flex w-full flex-col gap-3" @submit="send">
    <MJsonEditor name="config" label="Config" required :min-height="96" model-value="{ &quot;retries&quot;: 3 }" />
    <div class="flex gap-2">
      <MButton type="submit">
        Save
      </MButton>
      <MButton type="reset" variant="text">
        Reset
      </MButton>
    </div>
    <p v-if="sent" class="font-mono text-xs text-on-surface-variant">
      Sent: {{ sent }}
    </p>
  </MForm>
</template>
