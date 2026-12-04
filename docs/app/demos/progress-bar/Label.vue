<template>
  <div class="grid w-full max-w-sm gap-8">
    <MProgressBar label="Storage" show-value :value="64" />
    <MProgressBar label="Profile" show-value value-text="3 of 8 steps" :value="3" :max="8" />
    <MProgressBar label="Requests" color="warning" :value="9120" :max="10000">
      <template #value="{ text }">
        9,120 of 10,000 <span class="text-warning">({{ text }})</span>
      </template>
    </MProgressBar>
  </div>
</template>
