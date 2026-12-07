<script setup lang="ts">
import { ref } from 'vue'

const json = ref(`{
  "name": "billing-worker",
  "replicas": 3,
  "autoscale": { "min": 2, "max": 10 },
  "regions": ["eu-west-1", "us-east-1"],
  "debug": false,
  "owner": null
}`)
</script>

<template>
  <MJsonEditor v-model="json" label="Deployment" description="Tab indents. Press Escape, then Tab, to leave the editor." class="w-full" />
</template>
