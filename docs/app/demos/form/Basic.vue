<script setup lang="ts">
import { email, minLength, required } from '@regle/rules'
import { ref } from 'vue'

const form = ref({ name: '', email: '', password: '' })
// A field complains once it has been left, not at the first letter.
const { r$ } = useRegle(form, {
  name: { required },
  email: { required, email },
  password: {
    required,
    minLength: minLength(8),
  },
}, { autoDirty: false })

const sent = ref('')
async function save(data: typeof form.value) {
  await new Promise(resolve => setTimeout(resolve, 1200))
  sent.value = `Welcome, ${data.name}`
}
</script>

<template>
  <MForm :regle="r$" class="w-full max-w-xs" @submit="save">
    <MFormField :field="r$.name">
      <MTextField v-model.trim="form.name" label="Name" autocomplete="name" />
    </MFormField>
    <MFormField :field="r$.email">
      <MTextField v-model.trim="form.email" type="email" label="Email" autocomplete="email" />
    </MFormField>
    <MFormField :field="r$.password">
      <MTextField v-model="form.password" type="password" label="Password" description="8 characters or more." autocomplete="new-password" />
    </MFormField>
    <MButton type="submit">
      Create account
    </MButton>
    <p v-if="sent" class="text-xs text-success">
      {{ sent }}
    </p>
  </MForm>
</template>
