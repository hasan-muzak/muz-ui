<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextarea label="Environment" radius="lg" :ui="{ input: 'font-mono' }" spellcheck="false" wrap="off" resize="vertical" model-value="NODE_ENV=production" />
  </div>
</template>
