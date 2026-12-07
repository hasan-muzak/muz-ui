<template>
  <MPopover
    title="Shortcuts"
    description="Press ? anywhere to see them all."
    icon="keyboard"
    arrow
    closable
    :ui="{
      root: 'bg-inverse-surface text-inverse-on-surface',
      title: 'text-inverse-primary',
      description: 'text-inverse-on-surface',
      icon: 'text-inverse-primary',
      close: 'text-inverse-on-surface',
      closeIcon: 'text-inverse-on-surface',
      arrow: 'fill-inverse-surface',
    }"
  >
    <template #trigger>
      <MButton variant="outlined">
        Styled popover
      </MButton>
    </template>
  </MPopover>
</template>
