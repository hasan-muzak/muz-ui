<template>
  <MChip icon="share" label="Disabled" disabled />
  <MChip label="Disabled" disabled :model-value="true" />
  <MChip label="Disabled" disabled removable />
  <MChipGroup
    aria-label="Size"
    error="Choose a size."
    :options="[{ value: 's', label: 'S' }, { value: 'm', label: 'M' }, { value: 'l', label: 'L' }]"
  />
</template>
