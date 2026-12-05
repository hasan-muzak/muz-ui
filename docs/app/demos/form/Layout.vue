<script setup lang="ts">
import { required } from '@regle/rules'
import { ref } from 'vue'

const form = ref({
  first: 'Grace',
  last: 'Hopper',
  company: 'Acme',
  role: 'Engineer',
  bio: '',
})
const { r$ } = useRegle(form, {
  first: { required },
  last: { required },
  company: { required },
}, { autoDirty: false })
const locked = ref(false)
</script>

<template>
  <div class="flex w-full max-w-lg flex-col gap-4">
    <MSwitch v-model="locked" label="Locked" />
    <MForm :regle="r$" :disabled="locked" class="grid grid-cols-1 gap-4 sm:grid-cols-2" @submit="() => {}">
      <MFormField :field="r$.first">
        <MTextField v-model="form.first" label="First name" />
      </MFormField>
      <MFormField :field="r$.last">
        <MTextField v-model="form.last" label="Last name" />
      </MFormField>
      <MFormField :field="r$.company">
        <MTextField v-model="form.company" label="Company" />
      </MFormField>
      <MTextField v-model="form.role" label="Role" />
      <MTextarea v-model="form.bio" label="About" class="sm:col-span-2" />
      <div class="flex justify-end gap-2 sm:col-span-2">
        <MButton type="reset" variant="text">
          Undo changes
        </MButton>
        <MButton type="submit">
          Save
        </MButton>
      </div>
    </MForm>
  </div>
</template>
