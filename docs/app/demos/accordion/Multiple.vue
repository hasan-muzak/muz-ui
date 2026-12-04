<template>
  <MAccordion multiple :model-value="['a', 'b']">
    <MAccordionItem value="a" title="Status" content="Open, closed, archived." />
    <MAccordionItem value="b" title="Assignee" content="Anyone in the workspace." />
    <MAccordionItem value="c" title="Label" content="Bug, feature, question." />
  </MAccordion>
</template>
