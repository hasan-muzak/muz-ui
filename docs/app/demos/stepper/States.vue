<template>
  <MStepper
    class="max-w-2xl"
    :model-value="3"
    :steps="[
      { label: 'Build', description: '24 s' },
      { label: 'Test', error: '2 tests failed' },
      { label: 'Deploy', loading: true, complete: false },
      { label: 'Check', icon: 'visibility' },
      { label: 'Announce', disabled: true },
    ]"
  />
</template>
