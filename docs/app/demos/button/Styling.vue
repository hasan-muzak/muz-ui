<template>
  <div class="flex flex-wrap items-center gap-3">
    <MButton icon="rocket_launch" :ui="{ root: 'rounded-md px-6', icon: 'text-tertiary-container', label: 'uppercase tracking-wide' }">
      Launch
    </MButton>
    <MButton variant="outlined" trailing-icon="arrow_forward" :ui="{ trailingIcon: 'transition-transform group-hover:translate-x-0.5', root: 'group' }">
      Continue
    </MButton>
    <MButton variant="tonal" loading :ui="{ spinnerArc: 'text-tertiary', label: 'italic' }">
      Saving
    </MButton>
    <MButton variant="text" :ui="{ rippleWave: 'opacity-0', ripple: 'before:bg-tertiary' }">
      Tertiary state layer
    </MButton>
  </div>
</template>
