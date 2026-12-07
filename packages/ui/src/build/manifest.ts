/**
 * What the package exposes for auto-import. Kept by hand and checked by a test
 * against `runtime/index.ts`, so a new component cannot be forgotten here.
 */

/** Component base names; the public name is `M` + base (MButton). */
export const COMPONENTS = [
  'Accordion',
  'AccordionItem',
  'Alert',
  'AppBar',
  'AppLayout',
  'AreaChart',
  'Auth',
  'Autocomplete',
  'Avatar',
  'AvatarGroup',
  'Badge',
  'BarChart',
  'BarList',
  'Breadcrumb',
  'Button',
  'Calendar',
  'Card',
  'CardGroup',
  'CardSection',
  'ChartCard',
  'Checkbox',
  'CheckboxGroup',
  'Chip',
  'ChipGroup',
  'Clock',
  'CohortTable',
  'Combobox',
  'CommandCenter',
  'CopyButton',
  'DateField',
  'DateRangeField',
  'DescriptionList',
  'Dialog',
  'Divider',
  'DonutChart',
  'Drawer',
  'EmptyState',
  'Fab',
  'FabMenu',
  'FileField',
  'FileIcon',
  'FileUpload',
  'Filters',
  'Form',
  'FormField',
  'GeoChart',
  'HeatmapChart',
  'ContributionGraph',
  'Highlight',
  'Histogram',
  'HistogramControls',
  'Icon',
  'Kbd',
  'LineChart',
  'List',
  'ListGroup',
  'ListItem',
  'LogViewer',
  'Menu',
  'Metric',
  'NavigationRail',
  'Notifications',
  'NumberField',
  'OtpField',
  'PageHeader',
  'Pagination',
  'Popover',
  'Provider',
  'ProgressBar',
  'Tree',
  'Kanban',
  'SortableList',
  'FunnelChart',
  'GanttChart',
  'SankeyChart',
  'Treemap',
  'Gauge',
  'ScatterChart',
  'CategoryBar',
  'StatusDot',
  'StatusTracker',
  'SegmentedButton',
  'ProgressCircle',
  'RadarChart',
  'Radio',
  'RadioGroup',
  'Ripple',
  'Select',
  'Sidebar',
  'Skeleton',
  'Slider',
  'Snackbar',
  'SnackbarHost',
  'Stepper',
  'Switch',
  'Tab',
  'TabPanel',
  'Table',
  'Tabs',
  'Tag',
  'TagGroup',
  'TextField',
  'Textarea',
  'TimeField',
  'TimeRangeField',
  'Timeline',
  'TimelineItem',
  'Tooltip',
] as const

/** Components that live in a separate entry so their dependencies stay out of the main bundle. */
export const ENTRY_COMPONENTS: Record<string, string> = {
  CodeBlock: '@badelellc/ui/code',
  CodeGroup: '@badelellc/ui/code',
  JsonEditor: '@badelellc/ui/editor',
}

/**
 * Add-on themes: the export of each that defines it, by the name `theme` / `themes` use. Its file is
 * `runtime/themes/<name>/index.ts`, published as `@badelellc/ui/themes/<name>`, with its CSS beside it.
 */
export const THEME_ADDONS = {
  fab: 'fabTheme',
} as const satisfies Record<string, string>

/** An add-on theme the build knows by name, before its entry has been imported. */
export type AddonThemeName = keyof typeof THEME_ADDONS

export const COMPOSABLES = [
  'useColorScheme',
  'useDefaults',
  'useMotionSetting',
  'useMuzConfig',
  'useMuzContext',
  'useSnackbar',
  'useThemeRecipe',
] as const

export const PACKAGE_NAME = '@badelellc/ui'

/**
 * Regle (form validation) helpers that are auto-imported. Mirrors what
 * `@regle/nuxt` registers, so Nuxt and plain Vite apps behave the same.
 * Individual rules (`required`, `email` …) are imported explicitly from
 * `@regle/rules` to avoid common-name collisions.
 */
export const REGLE_IMPORTS = {
  '@regle/core': [
    'useRegle',
    'inferRules',
    'createRule',
    'defineRegleConfig',
    'useCollectScope',
    'useScopedRegle',
  ],
  '@regle/rules': [
    'withAsync',
    'withMessage',
    'withParams',
    'withTooltip',
  ],
}
