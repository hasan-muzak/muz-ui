<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MTextarea label="Required" required />
    <MTextarea label="Read-only" readonly model-value="Generated at every deploy." />
    <MTextarea label="Invalid" model-value="Hi" error="A little more, please." />
    <MTextarea label="Disabled" disabled model-value="Generated at every deploy." />
  </div>
</template>
