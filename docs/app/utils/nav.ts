export interface NavItem {
  title: string
  to: string
  description: string
  icon: string
  /** A word after it in the sidebar and the search, such as `New`. */
  badge?: string
}
export interface NavGroup {
  title: string
  icon: string
  pages: NavItem[]
}

/** Pages that are read in order, above the components in the sidebar. */
export interface NavSection {
  title: string
  pages: NavItem[]
}

export const GUIDE_SECTIONS: NavSection[] = [
  {
    title: 'Getting started',
    pages: [
      {
        title: 'Introduction',
        to: '/getting-started',
        description: 'What the library is and what it gives an app.',
        icon: 'waving_hand',
      },
      {
        title: 'Installation',
        to: '/getting-started/installation',
        description: 'Add it to a Nuxt app: one module, one stylesheet.',
        icon: 'download',
      },
      {
        title: 'Vite and Vue',
        to: '/getting-started/vite',
        description: 'Add it to a Vue app built with Vite, without Nuxt.',
        icon: 'bolt',
      },
      {
        title: 'Quickstart',
        to: '/getting-started/quickstart',
        description: 'A first screen with fields, a choice and buttons.',
        icon: 'rocket_launch',
      },
      {
        title: 'AI agents',
        to: '/getting-started/ai',
        description: 'Every page as Markdown, and llms.txt for coding agents.',
        icon: 'smart_toy',
      },
    ],
  },
  {
    title: 'Guides',
    pages: [
      {
        title: 'Configuration',
        to: '/guides/configuration',
        description: 'Every setting, at build time and at runtime.',
        icon: 'settings',
      },
      {
        title: 'Colours and themes',
        to: '/guides/colours',
        description: 'A brand colour, the colour roles, and switching themes.',
        icon: 'palette',
      },
      {
        title: 'Light and dark',
        to: '/guides/dark-mode',
        description: 'The visitor\'s scheme, remembered and applied before paint.',
        icon: 'dark_mode',
      },
      {
        title: 'Styling',
        to: '/guides/styling',
        description: 'class and ui: any element of any component.',
        icon: 'brush',
      },
      {
        title: 'Default props',
        to: '/guides/defaults',
        description: 'Change a component everywhere, or in part of a page.',
        icon: 'tune',
      },
      {
        title: 'Icons',
        to: '/guides/icons',
        description: 'Material Symbols, self-hosted and cut down.',
        icon: 'interests',
      },
      {
        title: 'Forms',
        to: '/guides/forms',
        description: 'Validation with Regle, errors under fields.',
        icon: 'checklist',
      },
      {
        title: 'Server rendering',
        to: '/guides/server-rendering',
        description: 'What renders where, and how it stays in step.',
        icon: 'dns',
      },
    ],
  },
]

/** The components, by what they are for. In the order of the sidebar and the start page. */
export const PAGE_GROUPS: NavGroup[] = [
  {
    title: 'Actions',
    icon: 'touch_app',
    pages: [
      {
        title: 'Button',
        to: '/components/button',
        description: 'Actions and choices, in five levels of emphasis.',
        icon: 'smart_button',
      },
      {
        title: 'Chip',
        to: '/components/chip',
        description: 'Small controls for filters, suggestions and actions.',
        icon: 'filter_alt',
      },
      {
        title: 'Segmented button',
        to: '/components/segmented-button',
        badge: 'New',
        description: 'Two to five options side by side, one or more of them chosen.',
        icon: 'view_week',
      },
      {
        title: 'Copy button',
        to: '/components/copy-button',
        description: 'Copies a value, and says so.',
        icon: 'content_copy',
      },
      {
        title: 'FAB',
        to: '/components/fab',
        description: 'The one main action of a screen, floating over it.',
        icon: 'add_circle',
      },
      {
        title: 'Menu',
        to: '/components/menu',
        description: 'Actions and choices from a button or a right click.',
        icon: 'menu_open',
      },
    ],
  },
  {
    title: 'Forms',
    icon: 'edit_square',
    pages: [
      {
        title: 'Autocomplete',
        to: '/components/autocomplete',
        description: 'Find something in a list by typing.',
        icon: 'manage_search',
      },
      {
        title: 'Checkbox',
        to: '/components/checkbox',
        description: 'Options that are on or off, alone or in a group.',
        icon: 'check_box',
      },
      {
        title: 'Combobox',
        to: '/components/combobox',
        description: 'A text field with suggestions.',
        icon: 'edit_note',
      },
      {
        title: 'File field',
        to: '/components/file-field',
        description: 'Files in a field as high as the others.',
        icon: 'attach_file',
      },
      {
        title: 'File upload',
        to: '/components/file-upload',
        description: 'Choose files or drop them, and send them.',
        icon: 'upload_file',
      },
      {
        title: 'Form',
        to: '/components/form',
        description: 'Validation with Regle, messages on the fields, and a submit button that waits.',
        icon: 'fact_check',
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
        title: 'Radio',
        to: '/components/radio',
        description: 'One choice out of a few.',
        icon: 'radio_button_checked',
      },
      {
        title: 'Select',
        to: '/components/select',
        description: 'One or more out of a list.',
        icon: 'arrow_drop_down_circle',
      },
      {
        title: 'Slider',
        to: '/components/slider',
        description: 'A number or a range on a line.',
        icon: 'tune',
      },
      {
        title: 'Switch',
        to: '/components/switch',
        description: 'One thing on or off, at once.',
        icon: 'toggle_on',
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
        title: 'JSON editor',
        to: '/components/json-editor',
        badge: 'New',
        description: 'Edit JSON as code: indenting, brackets, folding, errors where they are, and Format.',
        icon: 'data_object',
      },
    ],
  },
  {
    title: 'Date and time',
    icon: 'calendar_month',
    pages: [
      {
        title: 'Calendar',
        to: '/components/calendar',
        description: 'Days, months or years to choose from.',
        icon: 'calendar_month',
      },
      {
        title: 'Clock',
        to: '/components/clock',
        description: 'A time, from columns or on a dial.',
        icon: 'schedule',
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
    ],
  },
  {
    title: 'Charts',
    icon: 'bar_chart',
    pages: [
      {
        title: 'Area chart',
        to: '/components/area-chart',
        description: 'How something changes, and how much of it there is.',
        icon: 'area_chart',
      },
      {
        title: 'Bar chart',
        to: '/components/bar-chart',
        description: 'Amounts beside each other, or on top of each other.',
        icon: 'bar_chart',
      },
      {
        title: 'Bar list',
        to: '/components/bar-list',
        description: 'How many of each, with a bar for its share: the top statistics of a dashboard.',
        icon: 'format_list_numbered',
      },
      {
        title: 'Category bar',
        to: '/components/category-bar',
        badge: 'New',
        description: 'One bar split into the parts of a whole, such as a quota or a budget.',
        icon: 'stacked_bar_chart',
      },
      {
        title: 'Scatter chart',
        to: '/components/scatter-chart',
        badge: 'New',
        description: 'Points by two values, and a third as their size: how two measures relate.',
        icon: 'scatter_plot',
      },
      {
        title: 'Funnel chart',
        to: '/components/funnel-chart',
        badge: 'New',
        description: 'How many are left at each step, and how many drop out between them.',
        icon: 'filter_list',
      },
      {
        title: 'Gantt chart',
        to: '/components/gantt-chart',
        badge: 'New',
        description: 'Tasks on a timeline: when each starts and ends, how far it is, and what waits for it.',
        icon: 'view_timeline',
      },
      {
        title: 'Sankey chart',
        to: '/components/sankey-chart',
        badge: 'New',
        description: 'How much flows from what to what: sources, steps and where it ends.',
        icon: 'account_tree',
      },
      {
        title: 'Treemap',
        to: '/components/treemap',
        badge: 'New',
        description: 'Parts of a whole as boxes as large as they are, in groups.',
        icon: 'dashboard',
      },
      {
        title: 'Gauge',
        to: '/components/gauge',
        badge: 'New',
        description: 'One value on a scale, as an arc: how full, how busy, how good.',
        icon: 'speed',
      },
      {
        title: 'Chart card',
        to: '/components/chart-card',
        description: 'The large chart of a dashboard, on a card with its totals.',
        icon: 'query_stats',
      },
      {
        title: 'Cohort table',
        to: '/components/cohort-table',
        description: 'How groups that started together go on: retention, revenue and more by period.',
        icon: 'grid_on',
      },
      {
        title: 'Donut chart',
        to: '/components/donut-chart',
        description: 'Parts of a whole, and how large each is.',
        icon: 'donut_large',
      },
      {
        title: 'Geo chart',
        to: '/components/geo-chart',
        description: 'A value for each country, or each region of one, as a map from faint to full.',
        icon: 'public',
      },
      {
        title: 'Heatmap chart',
        to: '/components/heatmap-chart',
        description: 'A value for two things at once, such as the hour and the day, as tiles from faint to full.',
        icon: 'blur_on',
      },
      {
        title: 'Contribution graph',
        to: '/components/contribution-graph',
        description: 'A year of days in weeks, each as strong as how much happened on it.',
        icon: 'calendar_view_month',
      },
      {
        title: 'Histogram',
        to: '/components/histogram',
        description: 'Events over time, such as logs, and the range to look at.',
        icon: 'equalizer',
      },
      {
        title: 'Line chart',
        to: '/components/line-chart',
        description: 'How something changes over time.',
        icon: 'show_chart',
      },
      {
        title: 'Metric',
        to: '/components/metric',
        description: 'A number at a glance, how it changed and where it is going.',
        icon: 'monitoring',
      },
      {
        title: 'Radar chart',
        to: '/components/radar-chart',
        description: 'Things compared in several ways at once.',
        icon: 'hexagon',
      },
    ],
  },
  {
    title: 'Layout',
    icon: 'dashboard',
    pages: [
      {
        title: 'App layout',
        to: '/components/app-layout',
        description: 'The frame of an app: navigation, a header, the content and a footer, with a drawer on a narrow screen.',
        icon: 'dashboard',
      },
      {
        title: 'App bar',
        to: '/components/app-bar',
        description: 'The bar at the top of a page: a button for the navigation, the title and actions.',
        icon: 'top_panel_open',
      },
      {
        title: 'Page header',
        to: '/components/page-header',
        description: 'The top of a page: where it is, its title, and what can be done on it.',
        icon: 'title',
      },
      {
        title: 'Accordion',
        to: '/components/accordion',
        description: 'Sections that open and close under their headings.',
        icon: 'expand_circle_down',
      },
      {
        title: 'Card',
        to: '/components/card',
        description: 'A box for anything, from a number to a whole table.',
        icon: 'dashboard',
      },
      {
        title: 'Divider',
        to: '/components/divider',
        description: 'A thin line between things.',
        icon: 'horizontal_rule',
      },
    ],
  },
  {
    title: 'Data display',
    icon: 'table_rows',
    pages: [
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
        title: 'Description list',
        to: '/components/description-list',
        description: 'Labels and their values, on the page of one thing.',
        icon: 'list_alt',
      },
      {
        title: 'Status tracker',
        to: '/components/status-tracker',
        badge: 'New',
        description: 'A row of small bars, one per day or check: the history of a status.',
        icon: 'monitor_heart',
      },
      {
        title: 'Status dot',
        to: '/components/status-dot',
        badge: 'New',
        description: 'A coloured dot for a state, such as online or down, that can pulse.',
        icon: 'radio_button_checked',
      },
      {
        title: 'Tree',
        to: '/components/tree',
        badge: 'New',
        description: 'A hierarchy to open, select and check, loaded as it opens.',
        icon: 'account_tree',
      },
      {
        title: 'Sortable list',
        to: '/components/sortable-list',
        badge: 'New',
        description: 'A list to put in order, by dragging or with the keyboard.',
        icon: 'drag_indicator',
      },
      {
        title: 'Kanban',
        to: '/components/kanban',
        badge: 'New',
        description: 'Columns of cards that move between them as their state changes.',
        icon: 'view_kanban',
      },
      {
        title: 'Filters',
        to: '/components/filters',
        description: 'Narrow a list down: a panel of every filter, and a tag for each that is set.',
        icon: 'filter_list',
      },
      {
        title: 'Code block',
        to: '/components/code-block',
        description: 'Highlighted code that follows the theme.',
        icon: 'code',
      },
      {
        title: 'Code group',
        to: '/components/code-group',
        description: 'Several files of code, a tab for each with its logo.',
        icon: 'tab_group',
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
        title: 'Kbd',
        to: '/components/kbd',
        description: 'Keys of the keyboard, alone or as a shortcut.',
        icon: 'keyboard',
      },
      {
        title: 'List',
        to: '/components/list',
        description: 'Rows for settings, results and sidebars.',
        icon: 'list',
      },
      {
        title: 'Log viewer',
        to: '/components/log-viewer',
        description: 'Log entries by the thousand, loaded as you scroll, followed live, expanded to their payload.',
        icon: 'receipt_long',
      },
      {
        title: 'Table',
        to: '/components/table',
        description: 'Rows of data to sort, page, select and expand, as cards on small screens.',
        icon: 'table',
      },
      {
        title: 'Tag',
        to: '/components/tag',
        description: 'Labels on things, which can be removed.',
        icon: 'sell',
      },
      {
        title: 'Timeline',
        to: '/components/timeline',
        description: 'What happened, in order.',
        icon: 'timeline',
      },
    ],
  },
  {
    title: 'Feedback',
    icon: 'notifications',
    pages: [
      {
        title: 'Alert',
        to: '/components/alert',
        description: 'Messages about status, problems and results, with actions.',
        icon: 'error',
      },
      {
        title: 'Empty state',
        to: '/components/empty-state',
        description: 'What a place shows while there is nothing in it, and what to do about it.',
        icon: 'inbox',
      },
      {
        title: 'Notifications',
        to: '/components/notifications',
        description: 'What happened while you were away: a bell with a count, a list, and one opened with a way back.',
        icon: 'notifications',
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
        title: 'Skeleton',
        to: '/components/skeleton',
        description: 'The shape of what is still loading.',
        icon: 'shimmer',
      },
      {
        title: 'Snackbar',
        to: '/components/snackbar',
        description: 'Short messages that wait for their turn and leave by themselves.',
        icon: 'toast',
      },
    ],
  },
  {
    title: 'Navigation',
    icon: 'explore',
    pages: [
      {
        title: 'Breadcrumb',
        to: '/components/breadcrumb',
        description: 'The way from the top to the current page.',
        icon: 'arrow_forward_ios',
      },
      {
        title: 'Navigation rail',
        to: '/components/navigation-rail',
        description: 'The few main places of an app, as icons with a name, down the side.',
        icon: 'view_sidebar',
      },
      {
        title: 'Pagination',
        to: '/components/pagination',
        description: 'Pages of a long list, with their size.',
        icon: 'last_page',
      },
      {
        title: 'Sidebar',
        to: '/components/sidebar',
        description: 'The navigation of an app, ready to use: sections in a rail, rows beside it, folds to its icons.',
        icon: 'side_navigation',
      },
      {
        title: 'Stepper',
        to: '/components/stepper',
        description: 'A task in steps, and how far it is.',
        icon: 'linear_scale',
      },
      {
        title: 'Tabs',
        to: '/components/tabs',
        description: 'Parts of a page that take turns, or links between pages.',
        icon: 'tabs',
      },
    ],
  },
  {
    title: 'Overlays',
    icon: 'stacks',
    pages: [
      {
        title: 'Command center',
        to: '/components/command-center',
        description: 'Search and jump anywhere from one box: groups, filters, pages of their own, and a shortcut to open it.',
        icon: 'manage_search',
      },
      {
        title: 'Dialog',
        to: '/components/dialog',
        description: 'A question or short task on top of the page.',
        icon: 'select_window',
      },
      {
        title: 'Drawer',
        to: '/components/drawer',
        description: 'A panel from an edge of the screen.',
        icon: 'right_panel_open',
      },
      {
        title: 'Popover',
        to: '/components/popover',
        description: 'A small panel next to its button.',
        icon: 'chat_bubble',
      },
      {
        title: 'Tooltip',
        to: '/components/tooltip',
        description: 'A few words on hover and keyboard focus.',
        icon: 'tooltip',
      },
    ],
  },
  {
    // Ready-made pages and parts of pages, rather than parts of a screen.
    title: 'Pages',
    icon: 'web',
    pages: [
      {
        title: 'Auth',
        to: '/components/auth',
        description: 'Sign in, sign up, codes, links and new passwords, as one page.',
        icon: 'login',
      },
    ],
  },
  {
    title: 'Theming',
    icon: 'palette',
    pages: [
      {
        title: 'Foundations',
        to: '/showcase',
        description: 'Colour roles, type, icons and nested providers on one page.',
        icon: 'palette',
      },
      {
        title: 'Provider',
        to: '/components/provider',
        description: 'Theme, scheme, tokens and default props for a subtree.',
        icon: 'tune',
      },
      {
        title: 'Ripple',
        to: '/components/ripple',
        description: 'Hover and press feedback: wave or sweep.',
        icon: 'water_drop',
      },
    ],
  },
]
