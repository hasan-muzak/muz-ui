<template>
  <MCheckbox label="Unchecked" />
  <MCheckbox label="Checked" :model-value="true" />
  <MCheckbox label="Indeterminate" indeterminate />
  <MCheckbox label="Disabled" disabled />
  <MCheckbox label="Disabled, checked" disabled :model-value="true" />
</template>
