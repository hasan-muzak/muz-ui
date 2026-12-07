<template>
  <div class="grid w-full gap-4 lg:grid-cols-2">
    <MNotifications :items="null" loading inline :ui="{ root: 'max-h-80 w-full' }" />
    <MNotifications :items="[]" inline :ui="{ root: 'max-h-80 w-full' }" />
  </div>
</template>
