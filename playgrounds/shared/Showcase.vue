<script setup lang="ts">
import type { AccentFamily, ButtonSize, ButtonVariant, IconStyle, RippleMode, ShapeName, ThemeName } from '@badelellc/ui'
import { MAccordion, MAccordionItem, MButton, MCheckbox, MCheckboxGroup, MChip, MChipGroup, MDialog, MDrawer, MIcon, MPopover, MProvider, MRadio, MRadioGroup, MSwitch, MTag, MTagGroup, MTooltip, useColorScheme, useMuzConfig } from '@badelellc/ui'
import { computed, ref } from 'vue'

/**
 * One page that exercises every foundation feature. Shared by the Vite (SPA)
 * and Nuxt (SSR) playgrounds so both render exactly the same thing.
 */
const config = useMuzConfig()!
const { preference } = useColorScheme()

const themes: ThemeName[] = ['material', 'normal']
const shapes: ShapeName[] = ['rounded', 'sharp']
const ripples: RippleMode[] = ['wave', 'sweep', 'none']
const iconStyles: IconStyle[] = ['outlined', 'rounded', 'sharp']
const preferences = ['light', 'dark', 'auto'] as const
const variants: ButtonVariant[] = [
  'filled',
  'tonal',
  'elevated',
  'outlined',
  'text',
]
const sizes: ButtonSize[] = ['sm', 'md', 'lg']
const colors: AccentFamily[] = [
  'primary',
  'secondary',
  'tertiary',
  'error',
  'success',
  'warning',
  'info',
]
const surfaces = [
  'surface-container-lowest',
  'surface-container-low',
  'surface-container',
  'surface-container-high',
  'surface-container-highest',
]

const theme = computed({
  get: () => config.theme ?? 'material',
  set: (value) => { config.theme = value },
})
const shape = computed({
  get: () => config.shape ?? 'rounded',
  set: (value) => { config.shape = value },
})
const ripple = computed<RippleMode>({
  get: () => config.ripple ?? (theme.value === 'material'
    ? 'wave'
    : 'none'),
  set: (value) => { config.ripple = value },
})

const iconStyle = ref<IconStyle>('outlined')
const weight = ref(400)
const grade = ref(0)
const fill = ref(false)
function applyIcons(): void {
  config.icons = {
    style: iconStyle.value,
    weight: weight.value,
    grade: grade.value,
    fill: fill.value,
  }
}

const channels = ref(['email'])
const plan = ref('free')
const filters = ref<string[]>([])
const period = ref<string>()
const tags = ref(['design', 'research', 'mobile', 'q3'])

const loading = ref(false)
function simulate(): void {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 1500)
}
</script>

<template>
  <main class="mx-auto flex max-w-5xl flex-col gap-10 p-8 text-sm">
    <header class="flex flex-col gap-1">
      <h1 class="text-headline-sm">
        @badelellc/ui foundation
      </h1>
      <p class="text-on-surface-variant">
        Tokens, provider, icon, ripple and button. Every control below changes live settings.
      </p>
    </header>

    <section class="grid gap-4 rounded-lg border border-outline-variant bg-surface-container-low p-4 sm:grid-cols-2">
      <div class="flex flex-wrap items-center gap-2">
        <span class="w-16 text-xs text-on-surface-variant">Theme</span>
        <MButton v-for="name in themes" :key="name" size="sm" :variant="theme === name ? 'filled' : 'outlined'" @click="theme = name">
          {{ name }}
        </MButton>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span class="w-16 text-xs text-on-surface-variant">Scheme</span>
        <MButton
          v-for="name in preferences" :key="name" size="sm"
          :variant="preference === name ? 'filled' : 'outlined'"
          @click="preference = name"
        >
          {{ name }}
        </MButton>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span class="w-16 text-xs text-on-surface-variant">Shape</span>
        <MButton v-for="name in shapes" :key="name" size="sm" :variant="shape === name ? 'filled' : 'outlined'" @click="shape = name">
          {{ name }}
        </MButton>
      </div>
      <div class="flex flex-wrap items-center gap-2">
        <span class="w-16 text-xs text-on-surface-variant">Ripple</span>
        <MButton v-for="name in ripples" :key="name" size="sm" :variant="ripple === name ? 'filled' : 'outlined'" @click="ripple = name">
          {{ name }}
        </MButton>
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-title-md">
        Buttons
      </h2>
      <div v-for="size in sizes" :key="size" class="flex flex-wrap items-center gap-3">
        <span class="w-8 font-mono text-xs text-on-surface-variant">{{ size }}</span>
        <MButton v-for="variant in variants" :key="variant" :variant="variant" :size="size" icon="add">
          {{ variant }}
        </MButton>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <span class="w-8 font-mono text-xs text-on-surface-variant">off</span>
        <MButton v-for="variant in variants" :key="variant" :variant="variant" disabled>
          {{ variant }}
        </MButton>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <MButton v-for="color in colors" :key="color" :color="color">
          {{ color }}
        </MButton>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <MButton v-for="color in colors" :key="color" :color="color" variant="tonal">
          {{ color }}
        </MButton>
      </div>
      <div class="flex flex-wrap items-center gap-3">
        <MButton :loading="loading" icon="cloud_upload" @click="simulate">
          Click to load
        </MButton>
        <MButton variant="outlined" trailing-icon="arrow_forward" href="#top">
          Anchor
        </MButton>
        <MButton variant="tonal" :ui="{ root: 'rounded-none px-8' }">
          ui override
        </MButton>
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-title-md">
        Material Symbols
      </h2>
      <div class="flex flex-wrap items-center gap-4 text-xs">
        <label class="flex items-center gap-2">Style
          <select v-model="iconStyle" class="rounded-sm border border-outline bg-surface px-2 py-1" @change="applyIcons">
            <option v-for="name in iconStyles" :key="name">{{ name }}</option>
          </select>
        </label>
        <label class="flex items-center gap-2">Weight {{ weight }}
          <input v-model.number="weight" type="range" min="100" max="700" step="100" @input="applyIcons">
        </label>
        <label class="flex items-center gap-2">Grade {{ grade }}
          <input v-model.number="grade" type="range" min="-25" max="200" step="25" @input="applyIcons">
        </label>
        <MCheckbox v-model="fill" size="sm" label="Fill" @update:model-value="applyIcons" />
      </div>
      <div class="flex flex-wrap items-center gap-4 text-on-surface">
        <MIcon v-for="name in ['home', 'search', 'settings', 'favorite', 'notifications', 'person', 'dashboard', 'bar_chart']" :key="name" :name="name" :size="28" />
        <MIcon name="favorite" :size="28" fill class="text-error" label="Always filled" />
        <MIcon name="bolt" :size="40" :weight="700" class="text-primary" />
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-title-md">
        Colour roles
      </h2>
      <div class="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
        <div v-for="color in colors" :key="color" class="overflow-hidden rounded-md text-xs" :class="`tone-${color}`">
          <div class="bg-tone p-2 text-on-tone">
            {{ color }}
          </div>
          <div class="bg-tone-container p-2 text-on-tone-container">
            container
          </div>
        </div>
      </div>
      <div class="grid grid-cols-5 overflow-hidden rounded-md border border-outline-variant text-xs">
        <div v-for="name in surfaces" :key="name" class="p-3" :style="{ backgroundColor: `var(--mz-color-${name})` }">
          {{ name.replace('surface-container', 'container') }}
        </div>
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-title-md">
        Nested providers
      </h2>
      <div class="grid gap-4 sm:grid-cols-3">
        <MProvider scheme="dark" as="div">
          <div class="flex flex-col items-start gap-3 rounded-lg bg-surface p-4 text-on-surface">
            <span class="text-xs text-on-surface-variant">scheme="dark"</span>
            <MButton icon="dark_mode">
              Always dark
            </MButton>
          </div>
        </MProvider>
        <MProvider :tokens="{ 'color-primary': '#00b96b', 'color-on-primary': '#ffffff', 'shape-full': '2px' }" :defaults="{ MButton: { variant: 'filled', size: 'lg' } }">
          <div class="flex flex-col items-start gap-3 rounded-lg border border-outline-variant p-4">
            <span class="text-xs text-on-surface-variant">tokens + defaults</span>
            <MButton>Brand override</MButton>
          </div>
        </MProvider>
        <MProvider :theme="theme === 'material' ? 'normal' : 'material'" ripple="sweep">
          <div class="flex flex-col items-start gap-3 rounded-lg border border-outline-variant bg-surface p-4 text-on-surface">
            <span class="text-xs text-on-surface-variant">the other theme, sweep ripple</span>
            <MButton icon="swap_horiz">
              Other theme
            </MButton>
          </div>
        </MProvider>
      </div>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-title-md">
        Accordion
      </h2>
      <MAccordion model-value="reka">
        <MAccordionItem value="reka" icon="settings" title="Reka UI" content="Behaviour comes from a dependency of the built package." />
        <MAccordionItem value="ssr" icon="search" title="Server render" content="Closed panels are in the HTML." />
      </MAccordion>
    </section>

    <section class="flex flex-col gap-4">
      <h2 class="text-title-md">
        Checkbox, radio and switch
      </h2>
      <MCheckboxGroup v-model="channels" label="Notify me by" select-all="Everything" :options="[{ value: 'email', label: 'Email' }, { value: 'sms', label: 'SMS', badge: 'New' }]" />
      <MRadioGroup v-model="plan" label="Plan" variant="card" control-position="end" :columns="2">
        <MRadio value="free" label="Free" description="One project." />
        <MRadio value="pro" label="Pro" description="As many as you like." />
      </MRadioGroup>
      <MSwitch label="Daily backups" checked-icon="check" unchecked-icon="close" />
      <output class="font-mono text-xs">{{ plan }} {{ channels }}</output>
    </section>

    <section class="flex flex-col items-start gap-4">
      <h2 class="text-title-md">
        Chips and tags
      </h2>
      <MChipGroup v-model="filters" multiple label="Filters" :options="[{ value: 'unread', label: 'Unread' }, { value: 'starred', label: 'Starred', icon: 'star' }]" />
      <MChipGroup v-model="period" label="Period" variant="tonal" :options="[{ value: 'week', label: 'Week' }, { value: 'month', label: 'Month' }]" />
      <MChip icon="share" label="Share" />
      <MTagGroup v-model:tags="tags" removable :max="3" aria-label="Tags" />
      <MTag name="env" label="production" />
      <output class="font-mono text-xs">{{ filters }} {{ period }} {{ tags }}</output>
    </section>

    <section class="flex flex-col items-start gap-4">
      <h2 class="text-title-md">
        Overlays
      </h2>
      <MDrawer title="Drawer">
        <template #trigger>
          <MTooltip text="Opens a drawer" arrow>
            <MButton>Open drawer</MButton>
          </MTooltip>
        </template>
        <MDialog title="Dialog in a drawer">
          <template #trigger>
            <MButton>Open dialog</MButton>
          </template>
          <MPopover title="Popover in a dialog" arrow>
            <template #trigger>
              <MButton>Open popover</MButton>
            </template>
          </MPopover>
          <MDrawer title="Drawer in a dialog" side="bottom">
            <template #trigger>
              <MButton>Open another drawer</MButton>
            </template>
          </MDrawer>
        </MDialog>
      </MDrawer>
    </section>

    <section class="flex flex-col gap-2">
      <h2 class="text-title-md">
        Type
      </h2>
      <p class="text-headline-md">
        Google Sans Flex headline
      </p>
      <p class="text-body-md text-on-surface-variant">
        Body text at 14px. Controls default to 12px (text-xs).
      </p>
      <code class="font-mono text-xs">const font = 'JetBrains Mono' // 0O 1lI</code>
    </section>
  </main>
</template>
