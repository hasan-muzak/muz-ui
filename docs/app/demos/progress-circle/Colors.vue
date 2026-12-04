<template>
  <MProgressCircle v-for="(color, index) in ['primary', 'secondary', 'tertiary', 'success', 'warning', 'error', 'info', 'neutral']" :key="color" :color="color" :aria-label="color" :value="90 - index * 10" />
</template>
