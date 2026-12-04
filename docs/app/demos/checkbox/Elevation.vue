<template>
  <MCheckboxGroup variant="card" class="w-full" :columns="3" :model-value="['b']">
    <MCheckbox value="a" :elevation="2" label="Elevation 2" />
    <MCheckbox value="b" :elevation="2" :bordered="false" label="Without a line" />
    <MCheckbox value="c" :elevation="0" label="Flat" />
  </MCheckboxGroup>
</template>
