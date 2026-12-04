<script setup lang="ts">
import type { Component } from 'vue'
import { compile, markRaw, onErrorCaptured, shallowRef, watch } from 'vue'

/**
 * Renders a template string with every library component available.
 * A template that fails to compile keeps the last good render on screen.
 */
const props = defineProps<{ template: string }>()
const emit = defineEmits<{ error: [message: string | undefined] }>()

// Vue caches compiled templates, so a broken one only reports its error once.
const failures = new Map<string, string>()
const rendered = shallowRef<Component>()

watch(() => props.template, (template) => {
  let failure = failures.get(template)
  let render
  if (!failure) {
    try {
      render = compile(template, {
        onError: (error) => {
          failure ??= error.message
        },
      })
    }
    catch (error) {
      failure = error instanceof Error
        ? error.message
        : String(error)
    }
  }
  if (failure || !render) {
    failures.set(template, failure ?? 'Could not compile the template.')
    emit('error', failures.get(template))
    return
  }
  emit('error', undefined)
  rendered.value = markRaw({ name: 'LiveTemplate', components: library, render })
}, { immediate: true })

onErrorCaptured((error) => {
  emit('error', error.message)
  return false
})
</script>

<template>
  <component :is="rendered" v-if="rendered" />
</template>
