<script setup lang="ts">
import { required } from '@regle/rules'
import { ref, watch } from 'vue'

const form = ref({ handle: 'ada' })
const { r$ } = useRegle(form, {
  handle: { required },
}, { autoDirty: false })

/** What the server said about the handle. It goes once the handle is changed. */
const taken = ref('')
watch(() => form.value.handle, () => (taken.value = ''))

async function save(data: typeof form.value) {
  await new Promise(resolve => setTimeout(resolve, 800))
  if (data.handle === 'ada')
    taken.value = `@${data.handle} is taken already.`
}
</script>

<template>
  <MForm :regle="r$" class="w-full max-w-xs" @submit="save">
    <MFormField :field="r$.handle" :error="taken">
      <MTextField v-model.trim="form.handle" label="Handle" prefix="@" />
    </MFormField>
    <MButton type="submit">
      Save
    </MButton>
  </MForm>
</template>
