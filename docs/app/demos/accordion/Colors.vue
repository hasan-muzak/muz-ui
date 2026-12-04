<template>
  <MAccordion color="success" variant="tonal" model-value="a">
    <MAccordionItem value="a" icon="check_circle" title="Passed" content="42 checks." />
    <MAccordionItem value="b" icon="schedule" title="Duration" content="3 minutes." />
  </MAccordion>
  <MAccordion color="error" variant="tonal" model-value="a">
    <MAccordionItem value="a" icon="error" title="Failed" content="2 checks." />
    <MAccordionItem value="b" icon="schedule" title="Duration" content="1 minute." />
  </MAccordion>
</template>
