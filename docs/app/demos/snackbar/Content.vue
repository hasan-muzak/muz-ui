<template>
  <div class="flex w-full max-w-sm flex-col gap-3">
    <MSnackbar title="One line" />
    <MSnackbar title="With an icon" icon="wifi_off" />
    <MSnackbar title="Two lines" description="The second says what it means, or what to do next." closable />
    <MSnackbar title="Keep both versions of this file?" :action="[{ label: 'Replace' }, { label: 'Keep both' }]" />
    <MSnackbar title="Uploading" loading closable />
  </div>
</template>
