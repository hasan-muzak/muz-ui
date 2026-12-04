<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(true)
</script>

<template>
  <div class="grid gap-4">
    <MSwitch v-model="loading" label="Loading" />
    <div class="flex items-center gap-3">
      <MSkeleton :loading="loading" shape="circle">
        <MAvatar size="lg" name="Ada Lovelace" color="primary" />
      </MSkeleton>
      <MSkeleton :loading="loading" radius="full">
        <MButton>Follow</MButton>
      </MSkeleton>
      <MSkeleton :loading="loading">
        <MBadge label="Active" color="success" />
      </MSkeleton>
    </div>
  </div>
</template>
