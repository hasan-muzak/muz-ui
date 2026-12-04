<template>
  <div class="flex flex-wrap justify-center gap-6">
    <MCalendar v-for="locale in ['tr', 'ja', 'ar']" :key="locale" :locale="locale" :dir="locale === 'ar' ? 'rtl' : 'ltr'" bordered model-value="2026-12-17" />
  </div>
</template>
