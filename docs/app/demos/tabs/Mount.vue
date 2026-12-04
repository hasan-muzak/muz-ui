<template>
  <MTabs mount="active" class="w-full max-w-md" aria-label="Forms">
    <MTab value="first" label="First" />
    <MTab value="second" label="Second" />
    <template #panels>
      <MTabPanel value="first">
        <MCheckbox label="Forgotten when you leave this tab" />
      </MTabPanel>
      <MTabPanel value="second">
        The first panel is gone from the page.
      </MTabPanel>
    </template>
  </MTabs>
</template>
