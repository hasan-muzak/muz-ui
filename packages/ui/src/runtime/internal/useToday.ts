import type { ComputedRef } from 'vue'
import { getLocalTimeZone, today } from '@internationalized/date'
import { useDocumentVisibility } from '@vueuse/core'
import { computed, onMounted, shallowRef, watch } from 'vue'

/** Today, once the browser is there to say it: the server can be in another day. */
export function useToday(given: () => string | undefined): ComputedRef<string | undefined> {
  const local = shallowRef<string>()
  const visibility = useDocumentVisibility()
  const look = (): void => {
    local.value = today(getLocalTimeZone()).toString()
  }
  onMounted(look)
  // A tab can be open for days.
  watch(visibility, state => state === 'visible' && look())
  return computed(() => given() ?? local.value)
}
