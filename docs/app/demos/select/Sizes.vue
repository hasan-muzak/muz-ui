<template>
  <div class="grid w-full max-w-lg grid-cols-2 gap-x-4 gap-y-5">
    <MSelect size="sm" label="Small" :options="['One', 'Two', 'Three']" model-value="One" />
    <MSelect size="sm" multiple tags label="Small" :options="['One', 'Two', 'Three']" :model-value="['One', 'Two']" />
    <MSelect size="md" label="Medium" :options="['One', 'Two', 'Three']" model-value="One" />
    <MSelect size="md" multiple tags label="Medium" :options="['One', 'Two', 'Three']" :model-value="['One', 'Two']" />
    <MSelect size="lg" label="Large" :options="['One', 'Two', 'Three']" model-value="One" />
    <MSelect size="lg" multiple tags label="Large" :options="['One', 'Two', 'Three']" :model-value="['One', 'Two']" />
  </div>
</template>
