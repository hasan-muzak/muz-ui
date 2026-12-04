<template>
  <MRadioGroup label="One option" model-value="a">
    <MRadio value="a" label="Available" />
    <MRadio value="b" label="Not available" disabled />
  </MRadioGroup>
  <MRadioGroup label="The whole group" disabled model-value="a">
    <MRadio value="a" label="Selected" />
    <MRadio value="b" label="Not selected" />
  </MRadioGroup>
</template>
