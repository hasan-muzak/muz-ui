<template>
  <MAccordion>
    <MAccordionItem title="Kept while closed">
      <input class="rounded-sm border border-outline px-2 py-1" aria-label="Kept" placeholder="Type, close, reopen">
    </MAccordionItem>
    <MAccordionItem title="Removed while closed" unmount-on-hide>
      <input class="rounded-sm border border-outline px-2 py-1" aria-label="Removed" placeholder="Type, close, reopen">
    </MAccordionItem>
  </MAccordion>
</template>
