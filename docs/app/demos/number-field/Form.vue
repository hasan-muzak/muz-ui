<script setup lang="ts">
import { minValue, required } from '@regle/rules'
import { ref } from 'vue'

const form = ref<{ seats: number | null }>({ seats: null })
const { r$ } = useRegle(form, {
  seats: {
    required,
    minValue: minValue(3),
  },
}, { autoDirty: false })
</script>

<template>
  <form class="grid w-full max-w-xs gap-4" novalidate @submit.prevent="r$.$validate()">
    <MNumberField v-model="form.seats" label="Seats" required :min="0" :clamp="false" :error="r$.seats.$errors[0]" @blur="r$.seats.$touch()" />
    <MButton type="submit">
      Continue
    </MButton>
  </form>
</template>
