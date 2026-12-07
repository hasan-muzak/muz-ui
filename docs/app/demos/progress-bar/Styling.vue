<template>
  <div class="grid w-full max-w-sm gap-6">
    <MProgressBar :value="64" label="Upload" show-value :ui="{ track: 'h-2', bar: 'bg-tertiary', rest: 'bg-tertiary/20', stop: 'bg-tertiary', value: 'font-semibold' }" />
    <MProgressBar label="Waiting for the server" :ui="{ label: 'text-on-surface-variant', longBar: 'bg-secondary' }" />
  </div>
</template>
