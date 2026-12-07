<script setup lang="ts">
const props = withDefaults(defineProps<{ title: string, level?: 2 | 3, id?: string }>(), { level: 2 })

const id = props.id ?? slugify(props.title)
useTocEntry({ id, title: props.title, level: props.level })
</script>

<template>
  <section :id="id" class="scroll-mt-20" :class="props.level === 2 ? 'mt-14' : 'mt-10'">
    <component
      :is="`h${props.level}`"
      class="group relative mb-3 flex items-center gap-2 font-semibold tracking-tight"
      :class="props.level === 2 ? 'text-headline-sm' : 'text-title-lg'"
    >
      <a :href="`#${id}`" class="rounded-xs outline-primary focus-visible:outline-2">{{ props.title }}</a>
      <a
        :href="`#${id}`"
        :aria-label="`Link to ${props.title}`"
        class="flex size-6 items-center justify-center rounded-sm border border-outline-variant text-on-surface-variant opacity-0 outline-primary group-hover:opacity-100 hover:text-primary focus-visible:opacity-100 focus-visible:outline-2"
      >
        <MIcon name="link" :size="16" />
      </a>
    </component>
    <slot />
  </section>
</template>
