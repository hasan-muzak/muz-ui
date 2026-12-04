<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MNumberField variant="outlined" label="Outlined" :model-value="12" />
    <MNumberField variant="filled" label="Filled" :model-value="12" />
    <MNumberField variant="underlined" label="Underlined" :model-value="12" />
    <MNumberField variant="text" label="Text" :model-value="12" />
    <MNumberField surface variant="text" label="Surface" :model-value="12" />
    <MNumberField surface variant="text" controls="split" label="Surface, split" :model-value="12" />
  </div>
</template>
