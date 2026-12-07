<template>
  <div class="grid w-full max-w-xl gap-6">
    <MStatusTracker loading title="Loading" />
    <MStatusTracker :items="[]" title="Empty" empty-text="No checks yet" />
  </div>
</template>
