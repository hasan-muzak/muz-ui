<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField label="Username" model-value="ada" error="This name is taken. Try ada-l." />
    <MTextField variant="filled" label="Username" model-value="ada" error="This name is taken. Try ada-l." />
    <MTextField label="Without a message" invalid />
  </div>
</template>
