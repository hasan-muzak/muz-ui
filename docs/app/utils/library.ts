import type { Component } from 'vue'
import { MAccordion, MAccordionItem, MAlert, MBadge, MButton, MCheckbox, MCheckboxGroup, MDialog, MDrawer, MIcon, MPopover, MProvider, MRadio, MRadioGroup, MRipple, MSwitch, MTooltip } from '@muz/ui'
import { MCodeBlock } from '@muz/ui/code'

/** Every library component by tag name: what edited demos and the playground can render. */
export const library: Record<string, Component> = {
  MAccordion,
  MAccordionItem,
  MAlert,
  MBadge,
  MButton,
  MCheckbox,
  MCheckboxGroup,
  MCodeBlock,
  MDialog,
  MDrawer,
  MIcon,
  MPopover,
  MProvider,
  MRadio,
  MRadioGroup,
  MRipple,
  MSwitch,
  MTooltip,
}
