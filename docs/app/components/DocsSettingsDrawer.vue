<script setup lang="ts">
/**
 * Documentation settings, in a drawer from the right: how every page and demo looks. Each
 * setting says what it changes. They apply at once and stay for the visit.
 */
const open = defineModel<boolean>('open', { default: false })

const { theme, scheme, shape, ripple, animated } = useDocsSettings()

const SCHEMES = [
  { value: 'light', label: 'Light', icon: 'light_mode' },
  { value: 'dark', label: 'Dark', icon: 'dark_mode' },
  { value: 'auto', label: 'System', icon: 'computer' },
]
const THEMES = [
  { value: 'material', label: 'Material' },
  { value: 'normal', label: 'Normal' },
  { value: 'fab', label: 'Fab' },
]
const SHAPES = [
  { value: 'rounded', label: 'Rounded', icon: 'rounded_corner' },
  { value: 'sharp', label: 'Sharp', icon: 'crop_square' },
]
const RIPPLES = [
  { value: 'wave', label: 'Wave' },
  { value: 'sweep', label: 'Sweep' },
  { value: 'none', label: 'None' },
]
</script>

<template>
  <MDrawer v-model:open="open" side="right" size="md" title="Settings" description="How the documentation and every example in it look." icon="tune">
    <div class="flex flex-col gap-6">
      <section aria-labelledby="settings-scheme" class="flex flex-col gap-2">
        <h3 id="settings-scheme" class="text-title-sm">
          Colour scheme
        </h3>
        <p class="text-body-sm text-on-surface-variant">
          Light, dark, or whichever your system uses.
        </p>
        <MSegmentedButton v-model="scheme" :options="SCHEMES" required block size="sm" />
      </section>

      <section aria-labelledby="settings-theme" class="flex flex-col gap-2">
        <h3 id="settings-theme" class="text-title-sm">
          Theme
        </h3>
        <p class="text-body-sm text-on-surface-variant">
          Every component comes in both. Material follows Material 3; Normal is quieter.
        </p>
        <MSegmentedButton v-model="theme" :options="THEMES" required block size="sm" />
      </section>

      <section aria-labelledby="settings-shape" class="flex flex-col gap-2">
        <h3 id="settings-shape" class="text-title-sm">
          Shape
        </h3>
        <p class="text-body-sm text-on-surface-variant">
          Rounded corners, or square ones everywhere.
        </p>
        <MSegmentedButton v-model="shape" :options="SHAPES" required block size="sm" />
      </section>

      <section aria-labelledby="settings-ripple" class="flex flex-col gap-2">
        <h3 id="settings-ripple" class="text-title-sm">
          Ripple
        </h3>
        <p class="text-body-sm text-on-surface-variant">
          What a press looks like on buttons, rows and chips.
        </p>
        <MSegmentedButton v-model="ripple" :options="RIPPLES" required block size="sm" />
      </section>

      <MDivider />

      <MSwitch
        v-model="animated"
        label="Animations"
        description="Turn off to see every component without motion, as with reduced motion."
      />
    </div>
  </MDrawer>
</template>
