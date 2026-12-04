import type { Component } from 'vue'
import { MAlert, MButton, MIcon, MProvider, MRipple } from '@muz/ui'
import { MCodeBlock } from '@muz/ui/code'

/** Every library component by tag name: what edited demos and the playground can render. */
export const library: Record<string, Component> = {
  MAlert,
  MButton,
  MCodeBlock,
  MIcon,
  MProvider,
  MRipple,
}
