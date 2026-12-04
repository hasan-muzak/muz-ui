<script setup lang="ts">
import { email, minLength, required } from '@regle/rules'
import { ref } from 'vue'

const form = ref({ email: '', password: '' })
// Complain when someone leaves a field, not at the first letter.
const { r$ } = useRegle(form, {
  email: { required, email },
  password: {
    required,
    minLength: minLength(8),
  },
}, { autoDirty: false })

const sent = ref(false)
async function submit() {
  const { valid } = await r$.$validate()
  sent.value = valid
}
</script>

<template>
  <form class="grid w-full max-w-xs gap-4" novalidate @submit.prevent="submit">
    <MTextField v-model.trim="form.email" type="email" label="Email" required :error="r$.email.$errors[0]" @blur="r$.email.$touch()" />
    <MTextField v-model="form.password" type="password" label="Password" required description="8 characters or more." :error="r$.password.$errors[0]" @blur="r$.password.$touch()" />
    <MButton type="submit">
      Create account
    </MButton>
    <p v-if="sent" class="text-body-sm text-success">
      Account created
    </p>
  </form>
</template>
