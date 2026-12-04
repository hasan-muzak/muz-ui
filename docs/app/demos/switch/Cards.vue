<template>
  <div class="grid w-full gap-3 sm:grid-cols-2">
    <MSwitch variant="card" control-position="end" icon="public" label="CDN" description="Serve files from 300 cities." :model-value="true" />
    <MSwitch variant="card" control-position="end" icon="shield" label="Firewall" description="Block known attackers." />
  </div>
</template>
