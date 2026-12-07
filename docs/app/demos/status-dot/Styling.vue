<template>
  <MStatusDot
    pulse
    status="down"
    label="Payments"
    :ui="{ indicator: 'size-3', dot: 'ring-2 ring-surface', pulse: 'opacity-30', label: 'font-medium uppercase tracking-wide' }"
  />
  <MStatusDot status="operational" label="Square" :ui="{ dot: 'rounded-xs', pulse: 'rounded-xs' }" />
</template>
