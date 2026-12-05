<template>
  <div class="grid w-full max-w-xl items-start gap-6 sm:grid-cols-2">
    <MFileField v-for="variant in ['outlined', 'filled', 'underlined', 'text']" :key="variant" :variant="variant" :label="variant" placeholder="Choose a file" />
    <MFileField label="With a button" label-placement="top" placeholder="No file" browse-label="Browse" />
    <MFileField label="Another icon" icon="add_photo_alternate" accept="image/*" />
  </div>
</template>
