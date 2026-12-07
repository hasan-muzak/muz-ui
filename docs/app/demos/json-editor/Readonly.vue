<template>
  <div class="grid w-full gap-4 md:grid-cols-2">
    <MJsonEditor
      label="Response" readonly :min-height="96" model-value="{
  &quot;status&quot;: &quot;ok&quot;,
  &quot;took&quot;: 12
}"
    />
    <MJsonEditor
      label="Disabled" disabled :min-height="96" model-value="{
  &quot;locked&quot;: true
}"
    />
  </div>
</template>
