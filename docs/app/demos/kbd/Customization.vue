<template>
  <div class="flex flex-wrap items-center justify-center gap-6">
    <MKbd keys="mod+k" class="text-primary" />
    <MKbd keys="mod+k" radius="full" />
    <MKbd keys="ctrl+delete" platform="other" :labels="{ control: 'Strg', delete: 'Entf' }" />
    <MKbd><MIcon name="mic" label="Dictation" /></MKbd>
  </div>
</template>
