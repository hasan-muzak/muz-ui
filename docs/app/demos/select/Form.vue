<script setup lang="ts">
import { required } from '@regle/rules'
import { ref } from 'vue'

const form = ref<{ role: string | null, teams: string[] }>({ role: null, teams: [] })
const { r$ } = useRegle(form, {
  role: { required },
  teams: { required },
})
</script>

<template>
  <form class="grid w-full max-w-xs gap-4" novalidate @submit.prevent="r$.$validate()">
    <MSelect v-model="form.role" label="Role" required :options="['Viewer', 'Editor', 'Admin']" :error="r$.role.$errors[0]" />
    <MSelect v-model="form.teams" multiple tags label="Teams" required :options="['Design', 'Engineering', 'Sales']" :error="r$.teams.$errors.$self[0]" />
    <MButton type="submit">
      Invite
    </MButton>
  </form>
</template>
