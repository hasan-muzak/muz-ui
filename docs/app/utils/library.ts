import type { Component } from 'vue'
import { MButton, MIcon, MProvider, MRipple } from '@muz/ui'
import { MCodeBlock } from '@muz/ui/code'

/** Every library component by tag name: what edited demos and the playground can render. */
export const library: Record<string, Component> = {
  MButton,
  MCodeBlock,
  MIcon,
  MProvider,
  MRipple,
}
