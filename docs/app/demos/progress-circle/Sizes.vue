<template>
  <MProgressCircle size="xs" aria-label="xs" :value="60" />
  <MProgressCircle size="sm" aria-label="sm" :value="60" />
  <MProgressCircle size="md" aria-label="md" :value="60" />
  <MProgressCircle size="lg" aria-label="lg" :value="60" />
  <MProgressCircle size="xl" aria-label="xl" :value="60" />
  <MProgressCircle :size="64" :thickness="12" aria-label="Thick" :value="60" />
  <MProgressCircle :size="64" :thickness="2" hide-track aria-label="Thin" :value="60" />
</template>
