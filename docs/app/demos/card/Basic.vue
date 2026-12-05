<template>
  <MCard class="w-full max-w-md" title="Custom domain" description="Where your customers find you.">
    Point a CNAME record to <code>edge.acme.dev</code>. It can take an hour until it works everywhere.
    <template #actions>
      <MButton icon="more_horiz" variant="text" color="secondary" aria-label="More" />
    </template>
    <template #footer>
      <MButton>Add domain</MButton>
      <MButton variant="text">
        Read more
      </MButton>
    </template>
  </MCard>
</template>
