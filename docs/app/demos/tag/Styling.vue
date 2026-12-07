<template>
  <div class="grid gap-4">
    <div class="flex flex-wrap gap-2">
      <MTag name="env" label="production" color="error" :ui="{ name: 'uppercase', label: 'font-mono' }" />
      <MTag label="Ada Lovelace" avatar="Ada Lovelace" removable :ui="{ avatar: 'ring-1 ring-primary', removeIcon: 'text-error' }" />
    </div>
    <!-- `tag*` reaches every tag in the group, `more` the one that counts the rest. -->
    <MTagGroup
      :tags="['design', 'frontend', 'backend', 'infra', 'mobile']"
      :max="3"
      :ui="{ tagLabel: 'italic', tag: 'rounded-full', more: 'rounded-full', moreLabel: 'font-semibold' }"
    />
  </div>
</template>
