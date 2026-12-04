<template>
  <div class="grid w-full max-w-xs gap-4">
    <MCombobox clearable label="Branch" icon="account_tree" :options="['main', 'next', 'release/2.0']" model-value="feat/select" />
  </div>
</template>
