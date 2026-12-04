import type { Ref } from 'vue'
import { onMounted, ref } from 'vue'

/**
 * The page's reading direction, for Reka, which writes `dir="ltr"` on its elements
 * unless it is told otherwise. Left to right until mounted: the server does not know.
 */
export function useDirection(): Ref<'ltr' | 'rtl'> {
  const direction = ref<'ltr' | 'rtl'>('ltr')
  onMounted(() => {
    if (getComputedStyle(document.documentElement).direction === 'rtl')
      direction.value = 'rtl'
  })
  return direction
}
