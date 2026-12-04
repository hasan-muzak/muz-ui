<template>
  <MSwitch label="Daily backups" sublabel="(optional)" badge="New" />
  <MSwitch label="Daily backups" badge="New" description="One copy a day, kept for a week." :model-value="true">
    <template #actions>
      <a href="#label">How backups work</a>
    </template>
  </MSwitch>
</template>
