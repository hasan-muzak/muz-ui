<template>
  <div class="flex w-full max-w-sm flex-col gap-4">
    <MCheckbox control-position="end" label="Product news" description="About once a month." />
    <MCheckbox control-position="end" label="Security alerts" badge="Important" description="Sign-ins from new devices." :model-value="true" />
  </div>
</template>
