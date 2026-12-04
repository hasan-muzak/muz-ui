<template>
  <MAccordion indicator="add" indicator-open="remove" model-value="a">
    <MAccordionItem value="a" title="Two icons" content="One per state." />
  </MAccordion>
  <MAccordion indicator-position="start" model-value="a">
    <MAccordionItem value="a" title="At the start" content="The text lines up with the title." />
  </MAccordion>
  <MAccordion :indicator="false" model-value="a">
    <MAccordionItem value="a" title="None" content="Only the heading." />
  </MAccordion>
</template>
