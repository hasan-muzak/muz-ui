<template>
  <MSwitch label="Off" />
  <MSwitch label="On" :model-value="true" />
  <MSwitch label="Disabled" disabled />
  <MSwitch label="Disabled, on" disabled :model-value="true" />
  <MSwitch label="Invalid" error="Turn this on to continue." />
</template>
