export interface NavItem {
  title: string
  to: string
  description: string
  icon: string
}

/** Component pages, in the order they appear in navigation. */
export const COMPONENT_PAGES: NavItem[] = [
  {
    title: 'Accordion',
    to: '/components/accordion',
    description: 'Sections that open and close under their headings.',
    icon: 'expand_circle_down',
  },
  {
    title: 'Alert',
    to: '/components/alert',
    description: 'Messages about status, problems and results, with actions.',
    icon: 'error',
  },
  {
    title: 'Autocomplete',
    to: '/components/autocomplete',
    description: 'Find something in a list by typing.',
    icon: 'manage_search',
  },
  {
    title: 'Avatar',
    to: '/components/avatar',
    description: 'People and things as a picture or their initials, alone or in a group.',
    icon: 'account_circle',
  },
  {
    title: 'Badge',
    to: '/components/badge',
    description: 'A status, a count or something new.',
    icon: 'new_label',
  },
  {
    title: 'Breadcrumb',
    to: '/components/breadcrumb',
    description: 'The way from the top to the current page.',
    icon: 'arrow_forward_ios',
  },
  {
    title: 'Button',
    to: '/components/button',
    description: 'Actions and choices, in five levels of emphasis.',
    icon: 'smart_button',
  },
  {
    title: 'Calendar',
    to: '/components/calendar',
    description: 'Days, months or years to choose from.',
    icon: 'calendar_month',
  },
  {
    title: 'Checkbox',
    to: '/components/checkbox',
    description: 'Options that are on or off, alone or in a group.',
    icon: 'check_box',
  },
  {
    title: 'Chip',
    to: '/components/chip',
    description: 'Small controls for filters, suggestions and actions.',
    icon: 'filter_alt',
  },
  {
    title: 'Clock',
    to: '/components/clock',
    description: 'A time, from columns or on a dial.',
    icon: 'schedule',
  },
  {
    title: 'Combobox',
    to: '/components/combobox',
    description: 'A text field with suggestions.',
    icon: 'edit_note',
  },
  {
    title: 'Date field',
    to: '/components/date-field',
    description: 'A date that can be typed or chosen, with a time when needed.',
    icon: 'calendar_today',
  },
  {
    title: 'Date range field',
    to: '/components/date-range-field',
    description: 'A first and a last day, in one field or two.',
    icon: 'date_range',
  },
  {
    title: 'Dialog',
    to: '/components/dialog',
    description: 'A question or short task on top of the page.',
    icon: 'select_window',
  },
  {
    title: 'Divider',
    to: '/components/divider',
    description: 'A thin line between things.',
    icon: 'horizontal_rule',
  },
  {
    title: 'Drawer',
    to: '/components/drawer',
    description: 'A panel from an edge of the screen.',
    icon: 'right_panel_open',
  },
  {
    title: 'File upload',
    to: '/components/file-upload',
    description: 'Choose files or drop them, and send them.',
    icon: 'upload_file',
  },
  {
    title: 'Highlight',
    to: '/components/highlight',
    description: 'Marks what was searched for.',
    icon: 'ink_highlighter',
  },
  {
    title: 'Icon',
    to: '/components/icon',
    description: 'Material Symbols with fill, weight and grade.',
    icon: 'star',
  },
  {
    title: 'List',
    to: '/components/list',
    description: 'Rows for settings, results and sidebars.',
    icon: 'list',
  },
  {
    title: 'Menu',
    to: '/components/menu',
    description: 'Actions and choices from a button or a right click.',
    icon: 'menu_open',
  },
  {
    title: 'Number field',
    to: '/components/number-field',
    description: 'Amounts, prices and percentages, in the notation of the language.',
    icon: '123',
  },
  {
    title: 'OTP field',
    to: '/components/otp-field',
    description: 'The code from a message or an app.',
    icon: 'pin',
  },
  {
    title: 'Popover',
    to: '/components/popover',
    description: 'A small panel next to its button.',
    icon: 'chat_bubble',
  },
  {
    title: 'Progress bar',
    to: '/components/progress-bar',
    description: 'How far something is, as a line.',
    icon: 'horizontal_rule',
  },
  {
    title: 'Progress circle',
    to: '/components/progress-circle',
    description: 'How far something is, as a circle.',
    icon: 'progress_activity',
  },
  {
    title: 'Radio',
    to: '/components/radio',
    description: 'One choice out of a few.',
    icon: 'radio_button_checked',
  },
  {
    title: 'Ripple',
    to: '/components/ripple',
    description: 'Hover and press feedback: wave or sweep.',
    icon: 'water_drop',
  },
  {
    title: 'Select',
    to: '/components/select',
    description: 'One or more out of a list.',
    icon: 'arrow_drop_down_circle',
  },
  {
    title: 'Skeleton',
    to: '/components/skeleton',
    description: 'The shape of what is still loading.',
    icon: 'shimmer',
  },
  {
    title: 'Slider',
    to: '/components/slider',
    description: 'A number or a range on a line.',
    icon: 'tune',
  },
  {
    title: 'Snackbar',
    to: '/components/snackbar',
    description: 'Short messages that wait for their turn and leave by themselves.',
    icon: 'toast',
  },
  {
    title: 'Stepper',
    to: '/components/stepper',
    description: 'A task in steps, and how far it is.',
    icon: 'linear_scale',
  },
  {
    title: 'Switch',
    to: '/components/switch',
    description: 'One thing on or off, at once.',
    icon: 'toggle_on',
  },
  {
    title: 'Tabs',
    to: '/components/tabs',
    description: 'Parts of a page that take turns, or links between pages.',
    icon: 'tabs',
  },
  {
    title: 'Tag',
    to: '/components/tag',
    description: 'Labels on things, which can be removed.',
    icon: 'sell',
  },
  {
    title: 'Text field',
    to: '/components/text-field',
    description: 'One line of text: names, addresses, passwords and searches.',
    icon: 'text_fields',
  },
  {
    title: 'Textarea',
    to: '/components/textarea',
    description: 'More than one line of text. It grows with what is in it.',
    icon: 'notes',
  },
  {
    title: 'Time field',
    to: '/components/time-field',
    description: 'A time that can be typed or chosen.',
    icon: 'schedule',
  },
  {
    title: 'Time range field',
    to: '/components/time-range-field',
    description: 'From one time to another, also past midnight.',
    icon: 'timelapse',
  },
  {
    title: 'Tooltip',
    to: '/components/tooltip',
    description: 'A few words on hover and keyboard focus.',
    icon: 'tooltip',
  },
  {
    title: 'Provider',
    to: '/components/provider',
    description: 'Theme, scheme, tokens and default props for a subtree.',
    icon: 'tune',
  },
  {
    title: 'Code block',
    to: '/components/code-block',
    description: 'Highlighted code that follows the theme.',
    icon: 'code',
  },
]
