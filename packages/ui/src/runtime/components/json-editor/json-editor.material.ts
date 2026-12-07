import { tv } from '../../utils/tv'

/**
 * JSON editor: the field's label, line and support row around a code editor. The line is as
 * quiet as a field's until the pointer or focus is there; focus makes it the tone, 2px.
 * CodeMirror draws the lines, gutter and panels itself, coloured through the tokens.
 */
export const jsonEditorMaterial = tv({
  slots: {
    root: 'group/editor flex w-full min-w-0 flex-col gap-1.5 text-start text-on-surface',
    label: 'self-start text-sm font-medium text-on-surface-variant select-none group-data-disabled/editor:text-on-surface/38 group-data-invalid/editor:text-tone',
    required: 'text-error',
    frame: [
      'relative isolate flex min-w-0 flex-col overflow-hidden rounded-xs border border-outline/50 bg-surface-container-lowest',
      'outline-tone transition-[border-color] motion-150 ease-standard -outline-offset-1',
      'hover:border-outline group-data-invalid/editor:border-tone',
      'has-[.cm-focused]:border-tone has-[.cm-focused]:outline-1 forced-colors:has-[.cm-focused]:outline-[Highlight]',
      'group-data-disabled/editor:border-on-surface/12 group-data-disabled/editor:bg-transparent group-data-disabled/editor:text-on-surface/38',
    ],
    toolbar: 'flex min-h-9 shrink-0 items-center gap-1 border-b border-outline-variant bg-surface-container-low px-1',
    actions: 'flex min-w-0 items-center gap-0.5',
    position: 'ms-auto shrink-0 px-2 font-mono text-xs text-on-surface-variant tabular-nums',
    editor: 'relative min-w-0 font-mono',
    fallback: 'm-0 h-(--mz-editor-height) max-h-(--mz-editor-max) min-h-(--mz-editor-min) overflow-auto py-[0.5em] ps-[4em] pe-[0.75em] leading-[1.6] whitespace-pre text-on-surface',
    support: 'flex items-start gap-3 text-sm/5',
    description: 'min-w-0 grow text-on-surface-variant group-data-disabled/editor:text-on-surface/38',
    error: 'flex min-w-0 grow animate-fade-in items-start gap-1 text-tone [--mz-icon-size:1rem]',
    errorIcon: 'mt-0.5 shrink-0',
    errorText: 'min-w-0',
    errorPlace: 'text-on-surface-variant tabular-nums',
  },
  variants: {
    size: {
      xs: { editor: 'text-xs' },
      sm: { editor: 'text-[0.8125rem]' },
      md: { editor: 'text-sm' },
      lg: { editor: 'text-[0.9375rem]' },
      xl: { editor: 'text-base' },
    },
  },
  defaultVariants: {
    size: 'md',
  },
})
