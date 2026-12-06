<script setup lang="ts">
/**
 * A picture for a feature, drawn as a print screen: a field of small dots in the text's
 * colour, and the shape in larger dots of the page's tone. It is the halftone of the hero
 * as a still, so the page's pictures are one family, and it costs no canvas. The colours are on the
 * patterns' own dots: what a pattern draws inherits from where it is defined, not from the
 * shape it fills.
 */
const props = defineProps<{ kind: 'moon' | 'key' | 'clock' | 'pulse' | 'shield' }>()

const id = useId()
const field = `${id}-field`
const ink = `${id}-ink`
const shape = `${id}-shape`
</script>

<template>
  <svg viewBox="0 0 240 96" preserveAspectRatio="xMidYMid slice" aria-hidden="true" class="block h-24 w-full">
    <defs>
      <pattern :id="field" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="0.8" fill="currentColor" class="text-on-surface/25" />
      </pattern>
      <pattern :id="ink" width="6" height="6" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="3" r="2.3" fill="currentColor" class="text-tone" />
      </pattern>
      <mask :id="shape" maskUnits="userSpaceOnUse" x="0" y="0" width="240" height="96">
        <!-- White is drawn, black is cut away. -->
        <g v-if="props.kind === 'moon'">
          <circle cx="120" cy="48" r="36" fill="white" />
          <circle cx="138" cy="36" r="31" fill="black" />
          <circle cx="174" cy="24" r="4" fill="white" />
          <circle cx="192" cy="54" r="3" fill="white" />
          <circle cx="60" cy="30" r="3" fill="white" />
        </g>
        <g v-else-if="props.kind === 'key'">
          <circle cx="84" cy="48" r="27" fill="white" />
          <circle cx="78" cy="48" r="10" fill="black" />
          <rect x="108" y="42" width="84" height="12" fill="white" />
          <rect x="162" y="54" width="12" height="18" fill="white" />
          <rect x="180" y="54" width="12" height="12" fill="white" />
        </g>
        <g v-else-if="props.kind === 'clock'">
          <circle cx="120" cy="48" r="39" fill="white" />
          <circle cx="120" cy="48" r="28" fill="black" />
          <rect x="117" y="24" width="6" height="27" fill="white" />
          <rect x="117" y="45" width="24" height="6" fill="white" />
        </g>
        <g v-else-if="props.kind === 'pulse'">
          <rect v-for="(height, at) in [18, 30, 24, 48, 72, 60, 84, 54, 36, 66, 42, 24]" :key="at" :x="24 + at * 16.5" :y="90 - height" width="12" :height="height" fill="white" />
        </g>
        <g v-else>
          <path d="M120 6 L168 22 V48 C168 72 146 86 120 92 C94 86 72 72 72 48 V22 Z" fill="white" />
          <path d="M104 46 L116 58 L138 34" fill="none" stroke="black" stroke-width="9" />
        </g>
      </mask>
    </defs>
    <rect width="240" height="96" :fill="`url(#${field})`" />
    <rect width="240" height="96" :fill="`url(#${ink})`" :mask="`url(#${shape})`" />
  </svg>
</template>
