<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MProvider v-for="locale in ['en', 'tr', 'de-CH', 'fr', 'hi', 'ar-EG']" :key="locale" :locale="locale">
      <MNumberField :label="locale" :format="{ style: 'currency', currency: 'EUR' }" :min="0" :model-value="1234567.8" />
    </MProvider>
  </div>
</template>
