<template>
  <MCard class="w-full max-w-2xl" title="Visitors" title-variant="label" media-placement="end" media-width="70%">
    <div class="text-xl/6 font-semibold tabular-nums">
      1,284
    </div>
    <template #media>
      <svg viewBox="0 0 100 40" preserveAspectRatio="none" class="absolute inset-0 size-full p-4 text-primary" aria-hidden="true">
        <path v-for="y in [2, 14, 26, 38]" :key="y" :d="`M0 ${y}H100`" class="stroke-outline-variant" stroke-dasharray="3" vector-effect="non-scaling-stroke" />
        <path d="M0 34L10 36L20 28L30 30L40 35L50 24L60 4L70 27L80 24L90 31L100 22V38H0Z" fill="currentColor" opacity="0.1" />
        <path d="M0 34L10 36L20 28L30 30L40 35L50 24L60 4L70 27L80 24L90 31L100 22" fill="none" stroke="currentColor" stroke-width="1.5" vector-effect="non-scaling-stroke" />
      </svg>
    </template>
  </MCard>
</template>
