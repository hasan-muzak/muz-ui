<script setup lang="ts">
import { features } from './features'
</script>

<template>
  <MFeatureGrid class="w-full" layout="list" :columns="2" :items="features" />
</template>
