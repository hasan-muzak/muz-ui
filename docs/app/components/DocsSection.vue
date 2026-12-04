<script setup lang="ts">
const props = withDefaults(defineProps<{ title: string, level?: 2 | 3, id?: string }>(), { level: 2 })

const id = props.id ?? slugify(props.title)
useTocEntry({ id, title: props.title, level: props.level })
</script>

<template>
  <section :id="id" :class="props.level === 2 ? 'mt-12' : 'mt-8'">
    <component :is="`h${props.level}`" class="group mb-2 flex items-center gap-2" :class="props.level === 2 ? 'text-title-lg' : 'text-title-md'">
      {{ props.title }}
      <a :href="`#${id}`" :aria-label="`Link to ${props.title}`" class="rounded-xs text-on-surface-variant opacity-0 outline-primary group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2">
        <MIcon name="link" />
      </a>
    </component>
    <slot />
  </section>
</template>
