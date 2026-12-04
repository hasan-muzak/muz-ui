<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MSelect variant="outlined" label="Outlined" :options="['One', 'Two']" model-value="One" />
    <MSelect variant="filled" label="Filled" :options="['One', 'Two']" model-value="One" />
    <MSelect variant="underlined" label="Underlined" :options="['One', 'Two']" model-value="One" />
    <MSelect variant="text" label="Text" :options="['One', 'Two']" model-value="One" />
    <MSelect surface variant="text" label="Surface" :options="['One', 'Two']" model-value="One" />
    <MSelect label="With a placeholder" placeholder="Choose one" :options="['One', 'Two']" />
  </div>
</template>
