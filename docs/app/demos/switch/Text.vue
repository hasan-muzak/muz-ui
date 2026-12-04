<template>
  <MSwitch aria-label="Power" checked-text="ON" unchecked-text="OFF" :model-value="true" />
  <MSwitch aria-label="Visibility" checked-text="Public" unchecked-text="Private" control-size="lg" />
  <MSwitch aria-label="Environment" checked-text="Live" unchecked-text="Test" checked-icon="bolt" unchecked-icon="science" control-size="lg" :model-value="true" />
</template>
