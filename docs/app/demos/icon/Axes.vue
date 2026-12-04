<template>
  <div class="grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-3 text-xs text-on-surface-variant">
    <span>fill</span>
    <div class="flex gap-3 text-on-surface">
      <MIcon name="favorite" :size="28" />
      <MIcon name="favorite" :size="28" fill />
    </div>
    <span>weight</span>
    <div class="flex gap-3 text-on-surface">
      <MIcon name="favorite" :size="28" :weight="100" />
      <MIcon name="favorite" :size="28" :weight="300" />
      <MIcon name="favorite" :size="28" :weight="500" />
      <MIcon name="favorite" :size="28" :weight="700" />
    </div>
    <span>grade</span>
    <div class="flex gap-3 text-on-surface">
      <MIcon name="favorite" :size="28" :grade="-25" />
      <MIcon name="favorite" :size="28" :grade="0" />
      <MIcon name="favorite" :size="28" :grade="200" />
    </div>
  </div>
</template>
