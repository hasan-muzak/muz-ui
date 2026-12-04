<template>
  <MSwitch aria-label="Check when on" checked-icon="check" :model-value="true" />
  <MSwitch aria-label="Check or cross" checked-icon="check" unchecked-icon="close" />
  <MSwitch aria-label="Dark mode" checked-icon="dark_mode" unchecked-icon="light_mode" control-size="lg" :model-value="true" />
  <MSwitch aria-label="Sound" checked-icon="volume_up" unchecked-icon="volume_off" control-size="lg" />
</template>
