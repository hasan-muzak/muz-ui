<script setup lang="ts">
// A made-up server: it takes a second, and refuses an address at example.org.
async function subscribe(email: string): Promise<string> {
  await new Promise(resolve => setTimeout(resolve, 1000))
  if (email.endsWith('@example.org'))
    throw new Error('refused')
  return `Thanks. We will write to ${email} within a day.`
}
</script>

<template>
  <MCta
    class="w-full"
    layout="inline"
    look="contrast"
    title="Tomorrow's teams ship differently today"
    description="Tell us where to reach you, and we set up a demo with your own data."
    input
    placeholder="ada@example.com"
    :messages="{ submit: 'Get a demo' }"
    :on-submit="subscribe"
  />
</template>
