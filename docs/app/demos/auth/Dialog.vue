<script setup lang="ts">
import { fakeServer } from './api'
</script>

<template>
  <MDialog title="Sign in to comment" size="sm" closable>
    <template #trigger>
      <MButton icon="login">
        Sign in to comment
      </MButton>
    </template>
    <MAuth layout="plain" :providers="['google', 'github']" :messages="{ signInDescription: 'Your name shows next to what you write.' }" @submit="fakeServer">
      <!-- The dialog has the title; each step keeps its description. -->
      <template #header="{ step, title, description }">
        <p v-if="step !== 'sign-in'" class="text-sm font-medium">
          {{ title }}
        </p>
        <p class="text-xs text-on-surface-variant">
          {{ description }}
        </p>
      </template>
    </MAuth>
  </MDialog>
</template>
