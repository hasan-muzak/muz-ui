<template>
  <MNumberField
    label="Guests"
    :model-value="2"
    :min="1"
    class="w-full max-w-48"
    :ui="{ input: 'font-semibold', step: 'bg-surface-container', stepIcon: 'text-primary' }"
  />
</template>
