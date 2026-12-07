<template>
  <MForm :ui="{ root: 'gap-6 rounded-lg bg-surface-container-low p-4' }" class="w-full max-w-sm">
    <MFormField :ui="{ root: 'max-w-64' }">
      <MTextField label="Name" name="name" />
    </MFormField>
    <MTextField label="Email" name="email" type="email" :ui="{ container: 'bg-surface' }" />
  </MForm>
</template>
