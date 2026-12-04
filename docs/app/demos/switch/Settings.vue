<template>
  <div class="flex w-full max-w-md flex-col gap-4 [&>*+*]:border-t [&>*+*]:border-outline-variant [&>*+*]:pt-4">
    <MSwitch control-position="end" icon="mail" label="Product news" description="About once a month." />
    <MSwitch control-position="end" icon="shield" label="Security alerts" badge="Important" description="Sign-ins from new devices." :model-value="true" />
    <MSwitch control-position="end" icon="receipt_long" label="Invoices" description="Managed by your organisation." disabled :model-value="true" />
  </div>
</template>
