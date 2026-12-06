<script setup lang="ts">
import type { Radius } from '../utils/radius'
import { ref } from 'vue'
import MButton from '../components/button/Button.vue'
import MTextField from '../components/text-field/TextField.vue'

/**
 * A field and a button that hand what was typed to the page, as the newsletter of a footer and
 * the field of a call to action do. Busy while the page's promise runs; what it returns, or the
 * thank you, is said in a live region that is there from the start, so it is read when it changes.
 */
const props = defineProps<{
  label: string
  submitLabel: string
  success: string
  error: string
  type?: 'email' | 'text' | 'url'
  placeholder?: string
  onSubmit?: (value: string) => unknown
  radius?: Radius
  /** Size of the field and the button, which are as tall as each other. */
  size?: 'md' | 'lg'
  /** Id of a line that describes the field. */
  describedby?: string
}>()

const value = ref('')
const busy = ref(false)
const notice = ref<{ text: string, error: boolean }>()

async function submit(): Promise<void> {
  if (busy.value)
    return
  busy.value = true
  notice.value = undefined
  try {
    const result = await props.onSubmit?.(value.value)
    notice.value = {
      text: typeof result === 'string'
        ? result
        : props.success,
      error: false,
    }
    value.value = ''
  }
  catch {
    notice.value = { text: props.error, error: true }
  }
  finally {
    busy.value = false
  }
}
</script>

<template>
  <form class="flex w-full min-w-0 flex-col gap-2" data-mz-subscribe @submit.prevent="submit">
    <div class="flex min-w-0 flex-wrap items-start gap-2">
      <MTextField
        v-model="value"
        :type="props.type ?? 'email'"
        name="email"
        autocomplete="email"
        :label="props.label"
        :placeholder="props.placeholder"
        :readonly="busy"
        required
        :radius="props.radius"
        :size="props.size ?? 'md'"
        class="min-w-0 grow basis-48"
        :aria-describedby="props.describedby"
      />
      <MButton type="submit" :size="props.size ?? 'md'" :loading="busy" :radius="props.radius">
        {{ props.submitLabel }}
      </MButton>
    </div>
    <p role="status" class="text-xs/5" :class="[notice?.error ? 'text-error' : 'text-on-surface-variant', !notice && 'sr-only']">
      {{ notice?.text }}
    </p>
  </form>
</template>
