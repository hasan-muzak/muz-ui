<template>
  <MRadioGroup
    label="Plan"
    model-value="pro"
    :options="[{ value: 'free', label: 'Free' }, { value: 'pro', label: 'Pro', description: 'For a team' }]"
    :ui="{ label: 'text-primary', optionLabel: 'font-semibold', optionDescription: 'italic' }"
  />
</template>
