<template>
  <div class="grid w-full gap-4 lg:grid-cols-2">
    <MNotifications :items="null" loading inline height="20rem" width="100%" />
    <MNotifications :items="[]" inline height="20rem" width="100%" />
  </div>
</template>
