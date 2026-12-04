<template>
  <div class="grid w-full max-w-lg gap-6">
    <MFileUpload aria-label="Invoice" hint="PDF, up to 10 MB" accept=".pdf" />
    <MFileUpload variant="row" aria-label="Invoice" hint="PDF, up to 10 MB" accept=".pdf" />
    <MFileUpload variant="button" aria-label="Invoice" icon="attach_file" browse-label="Attach a file" hint="PDF, up to 10 MB" accept=".pdf" />
  </div>
</template>
