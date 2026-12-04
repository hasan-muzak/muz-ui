import type { Component } from 'vue'
import { MAccordion, MAccordionItem, MAlert, MButton, MDialog, MDrawer, MIcon, MPopover, MProvider, MRipple, MTooltip } from '@muz/ui'
import { MCodeBlock } from '@muz/ui/code'

/** Every library component by tag name: what edited demos and the playground can render. */
export const library: Record<string, Component> = {
  MAccordion,
  MAccordionItem,
  MAlert,
  MButton,
  MCodeBlock,
  MDialog,
  MDrawer,
  MIcon,
  MPopover,
  MProvider,
  MRipple,
  MTooltip,
}
