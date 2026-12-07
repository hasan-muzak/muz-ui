<template>
  <MJsonEditor
    label="Styled"
    model-value="{ &quot;theme&quot;: &quot;yours&quot; }"
    :min-height="96"
    class="w-full"
    :ui="{
      frame: 'rounded-xl border-primary/40 bg-surface-container',
      toolbar: 'bg-transparent',
      format: 'text-primary',
      formatLabel: 'font-semibold',
      copyButton: 'text-tertiary',
      position: 'text-primary',
      editor: 'text-[0.8125rem]',
    }"
  />
</template>
