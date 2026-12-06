<template>
  <div class="flex w-full flex-col gap-10">
    <MSectionHeader v-for="size in ['sm', 'md', 'lg']" :key="size" :size="size" :eyebrow="`size ${size}`" title="Close to every visitor">
      <template #title>
        Close to <span class="text-tone">every visitor</span>
      </template>
      <template #description>
        Forty regions, and the one nearest answers.
      </template>
    </MSectionHeader>
  </div>
</template>
