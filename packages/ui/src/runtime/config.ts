import type { ComputedRef, InjectionKey, Ref } from 'vue'
import type { ColorTokenName } from './color/roles'
import type { AccordionItemProps, AccordionProps } from './components/accordion/accordion'
import type { AlertProps } from './components/alert/alert'
import type { AppBarProps } from './components/app-bar/app-bar'
import type { AppLayoutProps } from './components/app-layout/app-layout'
import type { AuthProps } from './components/auth/auth'
import type { AvatarGroupProps, AvatarProps } from './components/avatar/avatar'
import type { BadgeProps } from './components/badge/badge'
import type { BarListProps } from './components/bar-list/bar-list'
import type { BreadcrumbProps } from './components/breadcrumb/breadcrumb'
import type { ButtonProps } from './components/button/button'
import type { CalendarProps } from './components/calendar/calendar'
import type { CardGroupProps, CardProps, CardSectionProps } from './components/card/card'
import type { CategoryBarProps } from './components/category-bar/category-bar'
import type { ChartCardProps } from './components/chart-card/chart-card'
import type { AreaChartProps, BarChartProps, ContributionGraphProps, DonutChartProps, GeoChartProps, HeatmapChartProps, LineChartProps, RadarChartProps } from './components/chart/chart'
import type { CheckboxGroupProps, CheckboxProps } from './components/checkbox/checkbox'
import type { ChipGroupProps, ChipProps } from './components/chip/chip'
import type { ClockProps } from './components/clock/clock'
import type { CodeBlockProps } from './components/code-block/code-block'
import type { CodeGroupProps } from './components/code-group/code-group'
import type { CohortTableProps } from './components/cohort-table/cohort-table'
import type { CommandCenterProps } from './components/command-center/command-center'
import type { CopyButtonProps } from './components/copy-button/copy-button'
import type { DateFieldProps, DateRangeFieldProps } from './components/date-field/date-field'
import type { DescriptionListProps } from './components/description-list/description-list'
import type { DialogProps } from './components/dialog/dialog'
import type { DividerProps } from './components/divider/divider'
import type { DrawerProps } from './components/drawer/drawer'
import type { EmptyStateProps } from './components/empty-state/empty-state'
import type { FabMenuProps, FabProps } from './components/fab/fab'
import type { FileFieldProps } from './components/file-field/file-field'
import type { FileIconProps } from './components/file-icon/file-icon'
import type { FileUploadProps } from './components/file-upload/file-upload'
import type { FiltersProps } from './components/filters/filters'
import type { FormFieldProps, FormProps } from './components/form/form'
import type { FunnelChartProps } from './components/funnel-chart/funnel-chart'
import type { GanttChartProps } from './components/gantt-chart/gantt-chart'
import type { GaugeProps } from './components/gauge/gauge'
import type { HighlightProps } from './components/highlight/highlight'
import type { HistogramControlsProps, HistogramProps } from './components/histogram/histogram'
import type { IconProps } from './components/icon/icon'
import type { JsonEditorProps } from './components/json-editor/json-editor'
import type { KanbanProps } from './components/kanban/kanban'
import type { KbdProps } from './components/kbd/kbd'
import type { ListGroupProps, ListItemProps, ListProps } from './components/list/list'
import type { LogViewerProps } from './components/log-viewer/log-viewer'
import type { MenuProps } from './components/menu/menu'
import type { MetricProps } from './components/metric/metric'
import type { NavigationRailProps } from './components/navigation-rail/navigation-rail'
import type { NotificationsProps } from './components/notifications/notifications'
import type { NumberFieldProps } from './components/number-field/number-field'
import type { OtpFieldProps } from './components/otp-field/otp-field'
import type { PageHeaderProps } from './components/page-header/page-header'
import type { PaginationProps } from './components/pagination/pagination'
import type { PopoverProps } from './components/popover/popover'
import type { ProgressBarProps } from './components/progress-bar/progress-bar'
import type { ProgressCircleProps } from './components/progress-circle/progress-circle'
import type { RadioGroupProps, RadioProps } from './components/radio/radio'
import type { RippleProps } from './components/ripple/ripple'
import type { SankeyChartProps } from './components/sankey-chart/sankey-chart'
import type { ScatterChartProps } from './components/scatter-chart/scatter-chart'
import type { SegmentedButtonProps } from './components/segmented-button/segmented-button'
import type { AutocompleteProps, ComboboxProps, SelectProps } from './components/select/select'
import type { SidebarProps } from './components/sidebar/sidebar'
import type { SkeletonProps } from './components/skeleton/skeleton'
import type { SliderProps } from './components/slider/slider'
import type { SnackbarQueue } from './components/snackbar/queue'
import type { SnackbarHostProps, SnackbarProps } from './components/snackbar/snackbar'
import type { SortableListProps } from './components/sortable-list/sortable-list'
import type { StatusDotProps } from './components/status-dot/status-dot'
import type { StatusTrackerProps } from './components/status-tracker/status-tracker'
import type { StepperProps } from './components/stepper/stepper'
import type { SwitchProps } from './components/switch/switch'
import type { TableProps } from './components/table/table'
import type { TabPanelProps, TabProps, TabsProps } from './components/tabs/tabs'
import type { TagGroupProps, TagProps } from './components/tag/tag'
import type { TextFieldProps } from './components/text-field/text-field'
import type { TextareaProps } from './components/textarea/textarea'
import type { TimeFieldProps, TimeRangeFieldProps } from './components/time-field/time-field'
import type { TimelineItemProps, TimelineProps } from './components/timeline/timeline'
import type { TooltipProps } from './components/tooltip/tooltip'
import type { TreeProps } from './components/tree/tree'
import type { TreemapProps } from './components/treemap/treemap'

/** The themes built into the library. Every component has a recipe for each. */
export type BuiltInTheme = 'material' | 'normal'

/**
 * Every theme an app can name. An add-on theme (`@badelellc/ui/themes/fab`) adds its name
 * here when it is imported, so `theme: 'fab'` is typed:
 *
 *   declare module '@badelellc/ui' { interface ThemeRegistry { mine: true } }
 */
export interface ThemeRegistry {
  material: true
  normal: true
}

/** The visual language. Each theme supplies tokens and one recipe per component. */
export type ThemeName = keyof ThemeRegistry

/** What the user asked for. `auto` follows the operating system. */
export type SchemePreference = 'light' | 'dark' | 'auto'
/** What is actually shown. */
export type ResolvedScheme = 'light' | 'dark'
/** `rounded` uses the theme's shape scale; `sharp` squares every corner. */
export type ShapeName = 'rounded' | 'sharp'
/**
 * Press / hover feedback on interactive controls.
 * - `wave`: Material ripple growing from the pointer.
 * - `sweep`: a low-opacity bar sliding in from the leading edge.
 * - `none`: the theme's own hover styles only.
 */
export type RippleMode = 'wave' | 'sweep' | 'none'
export type IconStyle = 'outlined' | 'rounded' | 'sharp'

export interface IconConfig {
  /** Which Material Symbols family to draw with. Its CSS file must be imported. */
  style: IconStyle
  /** Stroke weight, 100–700. */
  weight: number
  /** Fine thickness adjustment, -50–200. Use a negative grade on dark surfaces. */
  grade: number
  /** Filled glyphs by default. */
  fill: boolean
}

/** Per-component default props, e.g. `{ MButton: { variant: 'tonal' } }`. */
export interface ComponentDefaults {
  MAccordion?: Partial<AccordionProps>
  MAccordionItem?: Partial<AccordionItemProps>
  MAlert?: Partial<AlertProps>
  MAppBar?: Partial<AppBarProps>
  MAppLayout?: Partial<AppLayoutProps>
  MAvatar?: Partial<AvatarProps>
  MAvatarGroup?: Partial<AvatarGroupProps>
  MBadge?: Partial<BadgeProps>
  MBarList?: Partial<BarListProps>
  MBarChart?: Partial<BarChartProps>
  MBreadcrumb?: Partial<BreadcrumbProps>
  MButton?: Partial<ButtonProps>
  MCalendar?: Partial<CalendarProps>
  MCard?: Partial<CardProps>
  MCardGroup?: Partial<CardGroupProps>
  MCardSection?: Partial<CardSectionProps>
  MChartCard?: Partial<ChartCardProps>
  MCheckbox?: Partial<CheckboxProps>
  MCheckboxGroup?: Partial<CheckboxGroupProps>
  MChip?: Partial<ChipProps>
  MCohortTable?: Partial<CohortTableProps>
  MChipGroup?: Partial<ChipGroupProps>
  MCodeBlock?: Partial<CodeBlockProps>
  MCodeGroup?: Partial<CodeGroupProps>
  MDateField?: Partial<DateFieldProps>
  MDateRangeField?: Partial<DateRangeFieldProps>
  MDialog?: Partial<DialogProps>
  MDivider?: Partial<DividerProps>
  MFileIcon?: Partial<FileIconProps>
  MFileField?: Partial<FileFieldProps>
  MFileUpload?: Partial<FileUploadProps>
  MForm?: Partial<FormProps>
  MFormField?: Partial<FormFieldProps>
  MDonutChart?: Partial<DonutChartProps>
  MDrawer?: Partial<DrawerProps>
  MHistogram?: Partial<HistogramProps>
  MHistogramControls?: Partial<HistogramControlsProps>
  MIcon?: Partial<IconProps>
  MJsonEditor?: Partial<JsonEditorProps>
  MKbd?: Partial<KbdProps>
  MLineChart?: Partial<LineChartProps>
  MList?: Partial<ListProps>
  MListGroup?: Partial<ListGroupProps>
  MListItem?: Partial<ListItemProps>
  MLogViewer?: Partial<LogViewerProps>
  MMenu?: Partial<MenuProps>
  MMetric?: Partial<MetricProps>
  MNavigationRail?: Partial<NavigationRailProps>
  MNotifications?: Partial<NotificationsProps>
  MAreaChart?: Partial<AreaChartProps>
  MAutocomplete?: Partial<AutocompleteProps>
  MClock?: Partial<ClockProps>
  MCombobox?: Partial<ComboboxProps>
  MCommandCenter?: Partial<CommandCenterProps>
  MHeatmapChart?: Partial<HeatmapChartProps>
  MContributionGraph?: Partial<ContributionGraphProps>
  MGeoChart?: Partial<GeoChartProps>
  MHighlight?: Partial<HighlightProps>
  MSelect?: Partial<SelectProps>
  MSidebar?: Partial<SidebarProps>
  MNumberField?: Partial<NumberFieldProps>
  MOtpField?: Partial<OtpFieldProps>
  MCopyButton?: Partial<CopyButtonProps>
  MFab?: Partial<FabProps>
  MFabMenu?: Partial<FabMenuProps>
  MDescriptionList?: Partial<DescriptionListProps>
  MEmptyState?: Partial<EmptyStateProps>
  MFilters?: Partial<FiltersProps>
  MPageHeader?: Partial<PageHeaderProps>
  MPagination?: Partial<PaginationProps>
  MPopover?: Partial<PopoverProps>
  MProgressBar?: Partial<ProgressBarProps>
  MScatterChart?: Partial<ScatterChartProps>
  MFunnelChart?: Partial<FunnelChartProps>
  MGanttChart?: Partial<GanttChartProps>
  MSankeyChart?: Partial<SankeyChartProps>
  MTreemap?: Partial<TreemapProps>
  MGauge?: Partial<GaugeProps>
  MSortableList?: Partial<SortableListProps>
  MKanban?: Partial<KanbanProps>
  MTree?: Partial<TreeProps>
  MSegmentedButton?: Partial<SegmentedButtonProps>
  MStatusTracker?: Partial<StatusTrackerProps>
  MStatusDot?: Partial<StatusDotProps>
  MCategoryBar?: Partial<CategoryBarProps>
  MProgressCircle?: Partial<ProgressCircleProps>
  MRadarChart?: Partial<RadarChartProps>
  MRadio?: Partial<RadioProps>
  MRadioGroup?: Partial<RadioGroupProps>
  MRipple?: Partial<RippleProps>
  MSkeleton?: Partial<SkeletonProps>
  MSlider?: Partial<SliderProps>
  MSnackbar?: Partial<SnackbarProps>
  MSnackbarHost?: Partial<SnackbarHostProps>
  MStepper?: Partial<StepperProps>
  MSwitch?: Partial<SwitchProps>
  MTab?: Partial<TabProps>
  MTabPanel?: Partial<TabPanelProps>
  MTable?: Partial<TableProps>
  MTabs?: Partial<TabsProps>
  MTag?: Partial<TagProps>
  MTagGroup?: Partial<TagGroupProps>
  MTextField?: Partial<TextFieldProps>
  MTextarea?: Partial<TextareaProps>
  MTimeField?: Partial<TimeFieldProps>
  MTimeRangeField?: Partial<TimeRangeFieldProps>
  MTimeline?: Partial<TimelineProps>
  MTimelineItem?: Partial<TimelineItemProps>
  MTooltip?: Partial<TooltipProps>
  MAuth?: Partial<AuthProps>
}

type ShapeToken = `shape-${'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' | 'full'}`
type KnownToken
  = | (ColorTokenName extends `--mz-${infer T}` ? T : never)
    | ShapeToken
    | `elevation-${1 | 2 | 3 | 4 | 5}`
    | `elevation-drop-${1 | 2 | 3 | 4 | 5}`
    | 'muted'
    | 'tint-opacity'
    | 'overlay'
    | 'overlay-blur'
    | 'motion-scale'
    | `state-${'hover' | 'focus' | 'pressed' | 'dragged'}`
    | `focus-ring-${'width' | 'offset' | 'color'}`

/**
 * Raw design-token overrides, written without the `--mz-` prefix:
 * `{ 'color-primary': '#00b96b', 'shape-md': '2px' }`. A pair is the value in light and in
 * dark, `{ 'color-background': ['#f9f8f6', '#14120f'] }`: a colour given as one value is
 * the same in both, so a dark band inside would stay light.
 */
export type TokenValue = string | number | readonly [light: string, dark: string]
export type TokenOverrides = Partial<Record<KnownToken, TokenValue>> & Record<string, TokenValue | undefined>

export interface MuzConfig {
  /** Visual language. @default 'material' */
  theme?: ThemeName
  /** Colour scheme used until the visitor chooses one. @default 'auto' */
  scheme?: SchemePreference
  /** @default 'rounded' */
  shape?: ShapeName
  /** @default 'wave' for Material, 'none' for Normal */
  ripple?: RippleMode
  /**
   * Turn off every animation: hover fades, ripples, open and close. State changes
   * still show, they are just instant. The OS "reduce motion" setting is respected either way.
   * @default false
   */
  disableAnimation?: boolean
  /**
   * Language tag for numbers, such as `tr` or `en-GB`. Not taken from the visitor's
   * browser, which the server does not know. @default 'en'
   */
  locale?: string
  icons?: Partial<IconConfig>
  defaults?: ComponentDefaults
  tokens?: TokenOverrides
  /** localStorage key for the visitor's scheme choice. @default 'mz-color-scheme' */
  storageKey?: string
}

export const DEFAULT_STORAGE_KEY = 'mz-color-scheme'

export const DEFAULT_ICONS: IconConfig = {
  style: 'outlined',
  weight: 400,
  grade: 0,
  fill: false,
}

/** Of the built-in themes. An add-on theme names its own, or has its base theme's: see `themeRipple`. */
export const DEFAULT_RIPPLE: Record<BuiltInTheme, RippleMode> = {
  material: 'wave',
  normal: 'none',
}

/** Attributes of one `<MProvider>` element. */
export interface ProviderLayer {
  'data-mz-theme'?: ThemeName
  'data-mz-scheme'?: ResolvedScheme
  'data-mz-shape'?: ShapeName
  'style'?: Record<string, string>
}

/** What an overlay needs to look the same outside the providers it was written in. */
export interface PortalScope {
  /** The providers around it, outermost first. */
  layers: ProviderLayer[]
  defaults: ComponentDefaults
}

/** Settings that cascade through `<MProvider>`. */
export interface MuzContext {
  theme: Readonly<Ref<ThemeName>>
  shape: Readonly<Ref<ShapeName>>
  ripple: Readonly<Ref<RippleMode>>
  disableAnimation: Readonly<Ref<boolean>>
  locale: Readonly<Ref<string>>
  icons: Readonly<Ref<IconConfig>>
  defaults: Readonly<Ref<ComponentDefaults>>
  /** For overlays, which render at the end of `<body>`. Leaves out `local` providers. */
  portal: Readonly<Ref<PortalScope>>
}

export interface ColorSchemeController {
  /** The stored choice: 'light', 'dark' or 'auto'. Writable. */
  preference: Ref<SchemePreference>
  /** The scheme currently shown. */
  resolved: ComputedRef<ResolvedScheme>
  /** Writable shortcut: `isDark.value = true`. */
  isDark: Ref<boolean>
  toggle: () => void
}

/**
 * Where a visitor's small choices are kept between visits, such as a folded sidebar. The only
 * place the library reads storage. Cookies in Nuxt, so the server renders what was chosen;
 * `localStorage` elsewhere, where the first render is in the browser.
 */
export interface MuzStorage {
  get: (key: string) => string | undefined
  /** `undefined` forgets it. */
  set: (key: string, value: string | undefined) => void
}

export const MUZ_CONTEXT: InjectionKey<MuzContext> = Symbol('muz.context')
export const MUZ_STORAGE: InjectionKey<MuzStorage> = Symbol('muz.storage')
export const MUZ_SCHEME: InjectionKey<ColorSchemeController> = Symbol('muz.scheme')
export const MUZ_SNACKBARS: InjectionKey<SnackbarQueue> = Symbol('muz.snackbars')
export const MUZ_CONFIG: InjectionKey<MuzConfig> = Symbol('muz.config')
