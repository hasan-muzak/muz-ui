<script setup>
import { ref } from 'vue'

const step = ref('account')
</script>

<template>
  <div class="flex w-full max-w-md flex-col gap-4">
    <MTabs v-model="step" aria-label="Sign up">
      <MTab value="account" label="Account" />
      <MTab value="team" label="Team" />
      <template #panels>
        <MTabPanel value="account">
          Your name and email address.
        </MTabPanel>
        <MTabPanel value="team">
          Invite the people you work with.
        </MTabPanel>
      </template>
    </MTabs>
    <MButton variant="tonal" class="self-start" @click="step = step === 'account' ? 'team' : 'account'">
      {{ step === 'account' ? 'Next' : 'Back' }}
    </MButton>
  </div>
</template>
