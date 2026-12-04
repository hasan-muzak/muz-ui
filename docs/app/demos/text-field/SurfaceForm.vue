<script setup lang="ts">
const defaults = {
  MTextField: {
    surface: true,
    variant: 'text',
    labelPlacement: 'top',
    size: 'lg',
  },
} as const
</script>

<template>
  <MProvider :defaults="defaults">
    <form class="grid w-full max-w-lg gap-x-6 gap-y-5 sm:grid-cols-2" @submit.prevent>
      <MTextField label="First name" model-value="Ada" autocomplete="given-name" />
      <MTextField label="Last name" model-value="Lovelace" autocomplete="family-name" />
      <MTextField label="Organization" placeholder="Organization, Inc." autocomplete="organization" class="sm:col-span-2" />
      <MTextField type="email" label="Email address" placeholder="name@example.com" autocomplete="email" class="sm:col-span-2" />
    </form>
  </MProvider>
</template>
