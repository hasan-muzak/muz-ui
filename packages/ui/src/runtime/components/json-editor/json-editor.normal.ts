import { tv } from '../../utils/tv'

/**
 * Normal theme JSON editor: a bordered box with a small radius, the label above in the
 * text colour. PROVISIONAL styling until the reference screenshots for this theme arrive.
 * The slots and variants are final and match the Material recipe.
 */
export const jsonEditorNormal = tv({
  slots: {
    root: 'group/editor flex w-full min-w-0 flex-col gap-1.5 text-start text-on-surface',
    label: 'self-start text-sm font-medium text-on-surface select-none group-data-disabled/editor:text-on-surface/38 group-data-invalid/editor:text-tone',
    required: 'text-error',
    frame: [
      'relative isolate flex min-w-0 flex-col overflow-hidden rounded-md border border-outline-variant bg-surface',
      'outline-tone/30 transition-[border-color,outline-color] motion-150 ease-standard',
      'hover:border-outline group-data-invalid/editor:border-tone',
      'has-[.cm-focused]:border-tone has-[.cm-focused]:outline-3 forced-colors:has-[.cm-focused]:outline-[Highlight]',
      'group-data-disabled/editor:bg-surface-container-low group-data-disabled/editor:text-on-surface/38',
    ],
    toolbar: 'flex min-h-9 shrink-0 items-center gap-1 border-b border-outline-variant bg-surface-container-lowest px-1',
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
