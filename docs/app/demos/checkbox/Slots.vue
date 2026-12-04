<template>
  <MCheckbox required>
    I accept the <a href="#label">terms of service</a>
  </MCheckbox>
  <MCheckbox label="Read replica" description="A copy that answers queries.">
    <template #badge>
      <MBadge color="success" label="Included" />
    </template>
    <template #actions>
      <MButton icon="open_in_new">Pricing</MButton>
    </template>
  </MCheckbox>
</template>
