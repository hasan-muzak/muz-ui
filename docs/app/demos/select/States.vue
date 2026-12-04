<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MSelect label="Required" required :options="['One', 'Two']" />
    <MSelect label="Clearable" clearable :options="['One', 'Two']" model-value="One" />
    <MSelect label="Read-only" readonly :options="['One', 'Two']" model-value="One" />
    <MSelect label="Disabled" disabled :options="['One', 'Two']" model-value="One" />
    <MSelect label="Invalid" :options="['One', 'Two']" error="Choose one, please." />
    <MSelect label="Loading" loading :options="[]" />
  </div>
</template>
