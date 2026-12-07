<script setup lang="ts">
import { useEventListener } from '@vueuse/core'

/**
 * The headings of the page, with the one being read marked. Rendered after the sections, so they
 * have all registered by the time this runs (on the server too).
 */
const toc = inject(TOC, [])
const { copyPage, copied, copying } = usePageMarkdown()

/** The last heading whose top has passed under the header. Unset on the server. */
const active = ref<string>()
let frame = 0
function update(): void {
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(() => {
    let current: string | undefined
    for (const item of toc) {
      const element = document.getElementById(item.id)
      if (element && element.getBoundingClientRect().top < 120)
        current = item.id
    }
    // At the end of the page the last heading may never reach the top.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4)
      current = toc.at(-1)?.id ?? current
    active.value = current ?? toc[0]?.id
  })
}
useEventListener('scroll', update, { passive: true })
useEventListener('resize', update, { passive: true })
onMounted(update)
watch(() => toc.length, () => nextTick(update))

function toTop(): void {
  window.scrollTo({ top: 0 })
}
</script>

<template>
  <div class="sticky top-20 hidden max-h-[calc(100dvh-6rem)] flex-col gap-6 overflow-y-auto pb-6 xl:flex">
    <nav v-if="toc.length" aria-label="Contents" class="flex flex-col text-xs">
      <span class="mb-2 text-label-lg text-on-surface">Contents</span>
      <ul class="flex flex-col border-s border-outline-variant">
        <li v-for="item in toc" :key="item.id">
          <a
            :href="`#${item.id}`"
            :aria-current="active === item.id ? 'location' : undefined"
            class="-ms-px block border-s-2 py-1 pe-2 outline-primary -outline-offset-2 focus-visible:outline-2"
            :class="[
              item.level === 3 ? 'ps-6' : 'ps-3',
              active === item.id
                ? 'border-primary font-medium text-primary'
                : 'border-transparent text-on-surface-variant hover:border-outline hover:text-on-surface',
            ]"
          >
            {{ item.title }}
          </a>
        </li>
      </ul>
    </nav>

    <div class="flex flex-col items-start gap-1 border-t border-outline-variant pt-4">
      <MButton size="xs" variant="text" color="secondary" :icon="copied ? 'check' : 'content_copy'" :loading="copying" @click="copyPage">
        {{ copied ? 'Copied' : 'Copy page as Markdown' }}
      </MButton>
      <MButton size="xs" variant="text" color="secondary" icon="vertical_align_top" @click="toTop">
        Back to top
      </MButton>
    </div>
  </div>
</template>
