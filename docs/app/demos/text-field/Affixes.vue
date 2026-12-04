<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField label="Website" prefix="https://" placeholder="example.com" />
    <MTextField label="Subdomain" suffix=".acme.dev" model-value="status" />
    <MTextField label="Username" icon="alternate_email" suffix="Available" :ui="{ suffix: 'text-success' }" model-value="ada" />
  </div>
</template>
