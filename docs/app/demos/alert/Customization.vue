<template>
  <MAlert class="rounded-none border-0 border-s-4 border-tone" title="Accent edge" description="Classes on the component replace the theme's classes on the root." />
  <MAlert
    variant="outlined"
    color="success"
    title="Custom parts"
    description="ui reaches each part."
    closable
    :ui="{ icon: 'self-center [--mz-icon-size:2rem]', title: 'font-mono', close: 'self-center' }"
  />
</template>
