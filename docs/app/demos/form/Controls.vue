<script setup lang="ts">
import { checked, required, withMessage } from '@regle/rules'
import { ref } from 'vue'

const regions = [
  { value: 'eu', label: 'Europe' },
  { value: 'us', label: 'United States' },
  { value: 'asia', label: 'Asia' },
]
const form = ref({
  region: null as string | null,
  plan: '',
  topics: [] as string[],
  start: null as string | null,
  terms: false,
})
const { r$ } = useRegle(form, {
  region: { required },
  plan: { required },
  topics: {
    required: withMessage(required, 'Choose one or more.'),
  },
  start: { required },
  terms: {
    checked: withMessage(checked, 'Accept the terms to go on.'),
  },
}, { autoDirty: false })

const sent = ref(false)
</script>

<template>
  <MForm :regle="r$" class="w-full max-w-sm" @submit="sent = true">
    <MFormField :field="r$.region">
      <MSelect v-model="form.region" label="Region" :options="regions" />
    </MFormField>
    <MFormField :field="r$.start">
      <MDateField v-model="form.start" label="Starts" />
    </MFormField>
    <MFormField :field="r$.plan">
      <MRadioGroup v-model="form.plan" label="Plan" orientation="horizontal">
        <MRadio value="free" label="Free" />
        <MRadio value="pro" label="Pro" />
        <MRadio value="team" label="Team" />
      </MRadioGroup>
    </MFormField>
    <MFormField :field="r$.topics">
      <MCheckboxGroup v-model="form.topics" label="Emails about">
        <MCheckbox value="news" label="News" />
        <MCheckbox value="tips" label="Tips" />
      </MCheckboxGroup>
    </MFormField>
    <MFormField :field="r$.terms" required>
      <MCheckbox v-model="form.terms" label="I accept the terms" />
    </MFormField>
    <div class="flex items-center gap-3">
      <MButton type="submit">
        Start
      </MButton>
      <span v-if="sent" class="text-xs text-success">Sent</span>
    </div>
  </MForm>
</template>
