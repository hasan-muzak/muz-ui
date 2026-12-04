<template>
  <MAccordion
    class="max-w-md"
    model-value="a"
    :ui="{ title: 'font-mono', body: 'text-on-surface' }"
  >
    <MAccordionItem value="a" title="Every item" content="Classes from the accordion's ui." />
    <MAccordionItem value="b" title="This item" content="Its own ui wins." :ui="{ title: 'font-sans text-primary' }" />
  </MAccordion>
</template>
