import type { Component } from 'vue'
import { MAccordion, MAccordionItem, MAlert, MButton, MDialog, MIcon, MProvider, MRipple } from '@muz/ui'
import { MCodeBlock } from '@muz/ui/code'

/** Every library component by tag name: what edited demos and the playground can render. */
export const library: Record<string, Component> = {
  MAccordion,
  MAccordionItem,
  MAlert,
  MButton,
  MCodeBlock,
  MDialog,
  MIcon,
  MProvider,
  MRipple,
}
