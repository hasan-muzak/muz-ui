<template>
  <MProvider disable-animation>
    <MAlert closable title="No animation in here" description="Hover, press and close are instant.">
      <template #actions>
        <MButton variant="filled">Still</MButton>
        <MButton :disable-animation="false">Turned back on</MButton>
      </template>
    </MAlert>
  </MProvider>
</template>
