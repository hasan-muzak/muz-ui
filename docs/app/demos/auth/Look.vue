<script setup lang="ts">
import { fakeServer } from './api'
</script>

<template>
  <div class="h-[40rem] w-full overflow-hidden rounded-xl border border-outline-variant">
    <MAuth
      app-name="Acme"
      align="center"
      :providers="['google', 'github', 'microsoft']"
      provider-layout="grid"
      :field-props="{ variant: 'filled', labelPlacement: 'top', radius: 'lg' }"
      :button-props="{ color: 'tertiary', radius: 'lg' }"
      :provider-props="{ variant: 'tonal', radius: 'lg' }"
      class="h-full min-h-0"
      @submit="fakeServer"
    >
      <template #actions>
        <MButton variant="text" size="sm" href="#help">
          Help
        </MButton>
      </template>
    </MAuth>
  </div>
</template>
