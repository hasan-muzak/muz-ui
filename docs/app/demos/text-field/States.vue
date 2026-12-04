<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MTextField label="Required" required />
    <MTextField label="Read-only" readonly model-value="acme-production" />
    <MTextField label="Loading" loading model-value="acme" />
    <MTextField label="Disabled" disabled />
    <MTextField label="Disabled" disabled model-value="acme" />
    <MTextField variant="filled" label="Disabled" disabled model-value="acme" />
  </div>
</template>
