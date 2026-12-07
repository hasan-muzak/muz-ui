<template>
  <!-- browseLabel is the label of the inner button, reached under its prefix. -->
  <MFileField
    label="Attachment"
    browse-label="Browse"
    class="w-full max-w-sm"
    :ui="{ outline: 'border-dashed', browse: 'rounded-sm', browseLabel: 'uppercase tracking-wide', tagLabel: 'font-medium' }"
  />
</template>
