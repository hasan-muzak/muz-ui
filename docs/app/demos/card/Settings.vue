<script setup lang="ts">
import { ref } from 'vue'

const on = ref(true)
</script>

<template>
  <div class="grid w-full max-w-xl gap-3">
    <MCard description="Turns every page into Markdown for programs that ask for it.">
      <template #title>
        Markdown for agents <MBadge label="Pro" icon="lock" color="neutral" class="ms-1" />
      </template>
      <template #actions>
        <MSwitch disabled aria-label="Markdown for agents" />
      </template>
    </MCard>
    <MCard title="Two-step sign-in" layout="layered">
      Ask for a code from a phone after the password.
      <template #actions>
        <MSwitch v-model="on" aria-label="Two-step sign-in" />
      </template>
    </MCard>
    <MCard title="Delete this project" variant="tonal" color="error">
      Everything in it is gone at once, and nobody can bring it back.
      <template #footer>
        <MButton color="error">
          Delete
        </MButton>
      </template>
    </MCard>
  </div>
</template>
