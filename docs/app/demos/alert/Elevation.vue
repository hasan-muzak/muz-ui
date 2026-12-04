<template>
  <MAlert variant="elevated" :elevation="5" description="Elevation 5" />
  <MAlert variant="elevated" :elevation="0" bordered description="No shadow, a line" />
  <MAlert bordered description="Tonal with a line" />
  <MAlert :bordered="false" description="Tonal without one" />
</template>
