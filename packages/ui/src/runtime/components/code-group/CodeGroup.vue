<script setup lang="ts">
import type { CopyButtonSlots } from '../copy-button/copy-button'
import type { CodeGroupFile, CodeGroupProps } from './code-group'
import { TabsContent, TabsList, TabsRoot, TabsTrigger } from 'reka-ui'
import { computed, onBeforeUnmount, onMounted } from 'vue'
import { fileLogo, languageOf } from '../../code/file-logos'
import { highlight } from '../../code/highlighter'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { logoViewBox } from '../../utils/file-logo'
import { RADIUS_CLASS } from '../../utils/radius'
import { surfaceClass } from '../../utils/surface'
import { forwardUi } from '../../utils/ui'
import MCopyButton from '../copy-button/CopyButton.vue'
import MIcon from '../icon/Icon.vue'
import { codeGroupMaterial } from './code-group.material'
import { codeGroupNormal } from './code-group.normal'

const _props = withDefaults(defineProps<CodeGroupProps>(), {
  copyable: true,
  logos: undefined,
  bordered: undefined,
  disableAnimation: undefined,
})
const props = useDefaults(_props, 'MCodeGroup')
const { motionAttr } = useMotionSetting(props)

/** The name of the selected file. The first one when not set. */
const model = defineModel<string>()

const recipe = useThemeRecipe({ material: codeGroupMaterial, normal: codeGroupNormal })
const ui = computed(() => recipe.value())
/** The copy button, whose own part is `copy`. */
const copyUi = computed<CopyButtonSlots>(() => ({
  ...forwardUi<CopyButtonSlots>(props.ui, 'copy'),
  root: undefined,
  button: ui.value.button({
    class: [props.ui?.button, props.ui?.copyButton],
  }),
}))

const current = computed(() => props.files.find(file => file.name === model.value) ?? props.files[0])
const selected = computed(() => current.value?.name)

const textOf = (file: CodeGroupFile): string => file.label ?? file.name
const resolveLogo = computed(() => props.logos === false
  ? undefined
  : props.logos ?? fileLogo)
const tabs = computed(() => props.files.map(file => ({
  file,
  text: textOf(file),
  logo: file.icon
    ? undefined
    : resolveLogo.value?.(file.name),
})))

// Highlighted once per file and kept while the files stay the same. Synchronous, so the
// server and the client render the same markup.
const highlighted = computed(() => {
  const done = new Map<CodeGroupFile, string>()
  return (file: CodeGroupFile): string => {
    if (!done.has(file))
      done.set(file, highlight(file.code, file.lang ?? languageOf(file.name)))
    return done.get(file)!
  }
})

// Groups with the same `syncKey` tell each other, through the window, which tab was picked.
const EVENT = 'mz-code-group'
const storageKey = (): string => `mz-code-group:${props.syncKey}`

function pickByText(text: string): void {
  const file = props.files.find(candidate => textOf(candidate) === text)
  if (file)
    model.value = file.name
}

function select(name: unknown): void {
  const file = props.files.find(candidate => candidate.name === name)
  if (!file || file.name === selected.value)
    return
  model.value = file.name
  if (!props.syncKey)
    return
  try {
    localStorage.setItem(storageKey(), textOf(file))
  }
  catch {
    // Storage can be off. The tabs on this page still agree.
  }
  window.dispatchEvent(new CustomEvent(EVENT, {
    detail: {
      key: props.syncKey,
      text: textOf(file),
    },
  }))
}

function onSync(event: Event): void {
  const { key, text } = (event as CustomEvent<{ key: string, text: string }>).detail
  if (props.syncKey && key === props.syncKey)
    pickByText(text)
}

// After mounting, so the first render on the client is the server's.
onMounted(() => {
  window.addEventListener(EVENT, onSync)
  if (!props.syncKey)
    return
  try {
    const remembered = localStorage.getItem(storageKey())
    if (remembered)
      pickByText(remembered)
  }
  catch {}
})
onBeforeUnmount(() => window.removeEventListener(EVENT, onSync))
</script>

<template>
  <TabsRoot
    :model-value="selected"
    :class="ui.root({ class: [props.radius && RADIUS_CLASS[props.radius], surfaceClass(props), props.ui?.root, props.class] })"
    :data-mz-motion="motionAttr"
    data-mz-code-group=""
    @update:model-value="select"
  >
    <div :class="ui.header({ class: props.ui?.header })">
      <TabsList :class="ui.list({ class: props.ui?.list })">
        <TabsTrigger
          v-for="tab in tabs"
          :key="tab.file.name"
          :value="tab.file.name"
          :title="tab.file.label ? tab.file.name : undefined"
          :class="ui.tab({ class: props.ui?.tab })"
        >
          <span v-if="props.logos !== false || tab.file.icon" aria-hidden="true" :class="ui.tabIcon({ class: props.ui?.tabIcon })">
            <!-- eslint-disable-next-line vue/no-v-html -- a logo of the library's set or the app's own -->
            <svg v-if="tab.logo" :viewBox="logoViewBox(tab.logo)" :class="ui.tabLogo({ class: props.ui?.tabLogo })" v-html="tab.logo.body" />
            <MIcon v-else :name="tab.file.icon ?? 'draft'" :class="ui.tabSymbol({ class: props.ui?.tabSymbol })" />
          </span>
          <span :class="ui.tabLabel({ class: props.ui?.tabLabel })">{{ tab.text }}</span>
        </TabsTrigger>
      </TabsList>
    </div>
    <!-- One panel, which follows the selected file: Reka's own per tab would keep the old code during its exit. -->
    <TabsContent
      v-if="current"
      :key="current.name"
      :value="current.name"
      :tabindex="-1"
      :class="ui.body({ class: props.ui?.body })"
    >
      <!-- eslint-disable-next-line vue/no-v-html -- output of the highlighter, which escapes the source -->
      <div v-html="highlighted(current)" />
      <MCopyButton
        v-if="props.copyable"
        :value="current.code"
        label="Copy code"
        variant="tonal"
        :tooltip="false"
        :disable-animation="props.disableAnimation"
        :ui="copyUi"
        :class="ui.copy({ class: props.ui?.copy })"
      />
    </TabsContent>
  </TabsRoot>
</template>
