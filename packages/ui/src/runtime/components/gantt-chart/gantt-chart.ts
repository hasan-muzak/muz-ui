import type { GanttScale } from '../../utils/gantt'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { ChartColor, ChartTooltipSlots } from '../chart/chart'
import type { SkeletonSlots } from '../skeleton/skeleton'

export type { GanttScale }
export type GanttChartSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

/** A task: a bar from its first day to its last, or a milestone on one day. */
export interface GanttTask {
  /** What it is, such as `Design review`. */
  label: string
  /** Its first day: text such as `2026-12-07`, or a `Date` by its UTC day. Without one it is left out. */
  start: string | Date
  /** Its last day, which it takes up too. The first when not set. */
  end?: string | Date
  /** How much of it is done, from 0 to 1. */
  progress?: number
  /** A diamond on its first day, for a date to meet, in place of a bar. */
  milestone?: boolean
  /** The name of its group. Tasks of a group are below its name, in the order of the first of them. */
  group?: string
  /** Keys of the tasks that must end before it starts: an arrow comes from each. */
  dependsOn?: (string | number)[]
  /** Tells tasks apart, for Vue, `dependsOn`, `v-model:active` and `@select`. @default label */
  key?: string | number
  /** A colour of the theme, `1` to `8` for the charts' own, or any CSS colour, in place of `color`. */
  color?: ChartColor
}

/** Named parts that accept extra classes through the `ui` prop. */
export type GanttChartSlots = {
  root?: string
  /** What scrolls sideways when the days do not fit. */
  scroll?: string
  /** The names and the timeline in a grid, which has the focus. */
  plot?: string
  /** The empty cell above the names. */
  corner?: string
  /** The scale above the timeline. */
  scale?: string
  /** The row of months, or of years when the scale is months. */
  periods?: string
  /** A month or a year. */
  period?: string
  /** The row of the steps of the scale: days, weeks or months. */
  ticks?: string
  /** A step. */
  tick?: string
  /** The name of a group, at the start of its row. */
  groupLabel?: string
  /** The row of a group on the timeline. */
  groupRow?: string
  /** From the first day of its tasks to the last. */
  groupBar?: string
  /** The name of a task, at the start of its row. */
  label?: string
  /** The row of a task on the timeline. */
  row?: string
  /** The bar of a task. */
  bar?: string
  /** What is done of it, inside the bar. */
  progress?: string
  /** The diamond of a milestone. */
  milestone?: string
  /** Where the lines, today and the arrows are drawn, over the rows. */
  canvas?: string
  /** The lines between the steps of the scale. */
  line?: string
  /** The line at `today`. */
  today?: string
  /** The drawing of the arrows between tasks. */
  links?: string
  /** An arrow's line, from the end of a task to the start of the one that waits for it. */
  link?: string
  /** An arrow's head. */
  arrow?: string
  /** What stands in while it loads: a made-up scale and made-up rows, as the chart is laid out. */
  loading?: string
  /** The empty cell above the made-up names. */
  loadingCorner?: string
  /** The made-up scale above the made-up bars. */
  loadingScale?: string
  /** A made-up date on it. */
  loadingTick?: string
  /** The faint lines down from the made-up dates. */
  loadingGrid?: string
  /** One of them. */
  loadingGridLine?: string
  /** A made-up row, across both columns. */
  loadingRow?: string
  /** Where its made-up name is. */
  loadingName?: string
  /** Its made-up name. */
  loadingLine?: string
  /** Where its made-up bar is. */
  loadingTrack?: string
  /** Its made-up bar. */
  loadingBar?: string
  /** A made-up milestone, in place of a bar. */
  loadingMilestone?: string
  /** What shows without tasks: a drawing of a plan and the text beside it. */
  empty?: string
  /** Where the drawing is. */
  emptyArt?: string
  /** The drawing. */
  emptyDrawing?: string
  /** The frame of the drawing. */
  emptyPanel?: string
  /** The rule below the drawn dates. */
  emptyRule?: string
  /** A faint line down from a drawn date. */
  emptyGridLine?: string
  /** The drawn line at today. */
  emptyToday?: string
  /** A drawn arrow's head. */
  emptyArrow?: string
  /** The first bar drawn, in the primary colour. */
  emptyAccent?: string
  /** One of the other bars drawn. */
  emptyBar?: string
  /** A made-up name or date in the drawing. */
  emptyLine?: string
  /** A drawn arrow from one bar to the next. */
  emptyLink?: string
  /** What holds the text. */
  emptyLabel?: string
  /** The title, `emptyText`. */
  emptyText?: string
  /** The line below it, `emptyDescription`. */
  emptyDescription?: string
  /** A bar or a name while loading. Its parts are `skeleton…` (`skeletonBar`). */
  skeleton?: string
} & ChartTooltipSlots & PrefixedSlots<'skeleton', SkeletonSlots>

/** What `@select` gives: the task that was clicked, or chosen with Enter. */
export interface GanttChartSelection {
  task: GanttTask
  index: number
}

export interface GanttChartProps {
  /** The tasks, in the order of their rows. Can be missing while they are on their way. */
  tasks?: GanttTask[] | null
  /** Name for screen readers, such as `Release plan`. */
  label?: string
  /** The first day shown, such as `2026-12-01`. The first task's when not set. */
  from?: string
  /** The last day shown. The last task's when not set. */
  to?: string
  /** The steps of the timeline. Days up to five weeks, weeks up to about seven months, and months beyond, when not set. */
  scale?: GanttScale
  /** A line at this day, such as `2026-12-08`. Not read from the clock, which differs between the server and the browser. */
  today?: string
  /** First day of the week, for the week scale. 0 is Sunday. The language's when not set. */
  firstDay?: number
  /** Of every bar, unless a task has its own. A colour of the theme, `1` to `8` for the charts' own, or any CSS colour. @default 1 */
  color?: ChartColor
  /** Of the column with the names: any CSS length. @default '12rem' */
  labelWidth?: string
  /** Show what is done of each task inside its bar. @default true */
  showProgress?: boolean
  /** Draw arrows from tasks to those that wait for them. @default true */
  showLinks?: boolean
  /** Height of the rows and the text. Takes the card's when it is in one. @default 'md' */
  size?: GanttChartSize
  /** Show a tooltip at the task that is pointed at. @default true */
  tooltip?: boolean
  /** The tooltip's line with what is done, and what a screen reader says before it. @default 'Done' */
  progressLabel?: string
  /** Tasks are on their way. Without tasks, made-up rows stand in. */
  loading?: boolean
  /** Rows that stand in while it loads. @default 5 */
  placeholderRows?: number
  /** The title shown without tasks. @default 'No tasks yet' */
  emptyText?: string
  /** The line below it. @default 'Once there is a plan, each task will be a bar on its dates, with what waits for what.' */
  emptyDescription?: string
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: GanttChartSlots
}
