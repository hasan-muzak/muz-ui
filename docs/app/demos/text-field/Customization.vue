<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField
      aria-label="Search the docs"
      type="search"
      size="lg"
      radius="full"
      placeholder="Search the docs"
      :ui="{ container: 'bg-surface-container-low shadow-elevation-2', outline: 'border-transparent' }"
    />
    <MTextField label="Licence key" placeholder="XXXX-XXXX" :ui="{ input: 'font-mono uppercase tracking-widest' }" />
  </div>
</template>
