<template>
  <MCheckbox
    label="Round and green"
    description="One part at a time."
    color="success"
    radius="full"
    :ui="{ label: 'font-semibold', description: 'italic' }"
    :model-value="true"
  />
  <!-- `data-state` is on the root: checked, unchecked or indeterminate. -->
  <MCheckbox label="Done when checked" class="data-[state=checked]:line-through" />
</template>
