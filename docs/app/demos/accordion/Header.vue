<template>
  <MAccordion indicator-position="start" model-value="api">
    <MAccordionItem value="api" icon="key" title="API keys" description="Used by your servers">
      <template #trailing>
        3 active
      </template>
      <template #actions>
        <MButton size="sm" variant="text" icon="add">
          New key
        </MButton>
      </template>
      Keys are shown once, when you create them.
    </MAccordionItem>
    <MAccordionItem value="hooks" icon="webhook" title="Webhooks" description="Called when something changes">
      No endpoints yet.
    </MAccordionItem>
  </MAccordion>
</template>
