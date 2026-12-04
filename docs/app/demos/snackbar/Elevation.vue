<template>
  <div class="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
    <MSnackbar variant="elevated" :elevation="0" bordered title="A line, no shadow" />
    <MSnackbar variant="elevated" :elevation="1" title="Elevation 1" />
    <MSnackbar variant="elevated" :elevation="5" title="Elevation 5" />
    <MSnackbar bordered title="Both" />
  </div>
</template>
