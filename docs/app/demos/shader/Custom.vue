<script setup lang="ts">
import { SHADER_HEADER } from '@muz/ui'

// A shader of the app's own: rings from the pointer, in a colour of its own and the theme's surface.
const fragment = `${SHADER_HEADER}
uniform vec3 u_ring;
uniform float u_count;
void main() {
  vec2 p = gl_FragCoord.xy / u_resolution.y;
  vec2 m = u_mouse * vec2(u_resolution.x / u_resolution.y, 1.0);
  float d = distance(p, m);
  float ring = 0.5 + 0.5 * sin(d * u_count - u_time * 2.0);
  vec3 col = mix(u_surface, u_ring, ring * 0.35 * smoothstep(1.2, 0.0, d));
  gl_FragColor = vec4(col, 1.0);
}`
const count = ref(40)
const colors = ['#0b57d0', '#d93025', '#188038']
const color = ref(colors[0]!)
const errors = ref<string>()
</script>

<template>
  <div class="flex w-full flex-col gap-3">
    <MShader
      :fragment="fragment"
      :uniforms="{ u_ring: color, u_count: count }"
      pointer
      class="h-64 rounded-xl border border-outline-variant"
      @error="errors = $event"
    />
    <div class="flex flex-wrap items-center gap-3">
      <MSlider v-model="count" :min="10" :max="80" aria-label="Rings" class="w-48" />
      <MButton v-for="c in colors" :key="c" size="sm" :variant="c === color ? 'tonal' : 'text'" @click="color = c">
        {{ c }}
      </MButton>
    </div>
    <pre v-if="errors" class="text-xs text-error">{{ errors }}</pre>
  </div>
</template>
