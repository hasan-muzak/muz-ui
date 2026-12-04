<template>
  <MRadioGroup label="Backups" model-value="daily">
    <MRadio value="daily" label="Daily" sublabel="(recommended)" badge="New" />
    <MRadio value="hourly" label="Hourly" sublabel="(Pro plan)" badge="New" description="24 copies a day, kept for a week.">
      <template #actions>
        <a href="#label">Compare plans</a>
      </template>
    </MRadio>
  </MRadioGroup>
</template>
