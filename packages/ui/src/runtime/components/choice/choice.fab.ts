import { tv } from '../../utils/tv'
import { choiceNormal } from './choice.normal'

/**
 * Fab checkbox and radio (fabkit `Checkbox`). A 5% wash with a 1px line at 35%, 65% on hover;
 * checked, the accent fills it and lightens on hover. Focus is a 2px outline 2px outside the box;
 * disabled is half opacity. Boxes are 16 / 20 / 24px at `md` / `lg` / `xl` with a 4px corner.
 * Switches (fabkit `Toggle`): a 15% track, 35% on hover; on, the accent, lighter on hover. The thumb
 * is plain white with no shadow.
 */
export const choiceFab = tv({
  extend: choiceNormal,
  slots: {
    control: [
      'border-outline bg-on-surface/5 shadow-none transition-[background-color,border-color,opacity] motion-75',
      'peer-checked:border-tone peer-checked:bg-tone',
      'peer-disabled:border-outline peer-disabled:bg-on-surface/15 peer-disabled:opacity-50',
    ],
  },
  variants: {
    type: {
      checkbox: {
        control: [
          'rounded-xs',
          'peer-[:hover:not([data-disabled])]:border-on-surface/65 peer-[:hover:checked:not([data-disabled])]:border-[color-mix(in_oklab,var(--mz-tone),white_25%)] peer-[:hover:checked:not([data-disabled])]:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)]',
          'peer-data-indeterminate:border-tone peer-data-indeterminate:bg-tone',
        ],
      },
      radio: {
        control: 'peer-[:hover:not([data-disabled])]:border-on-surface/65 peer-[:hover:checked:not([data-disabled])]:border-[color-mix(in_oklab,var(--mz-tone),white_25%)]',
      },
    },
    track: {
      inset: {
        control: [
          'bg-on-surface/15',
          'peer-[:hover:not([data-disabled])]:bg-on-surface/35 peer-[:hover:checked:not([data-disabled])]:bg-[color-mix(in_oklab,var(--mz-tone),white_25%)]',
          'peer-disabled:bg-on-surface/15 peer-disabled:peer-checked:bg-tone',
        ],
        thumb: [
          'bg-on-surface text-surface shadow-none',
          'group-has-[>:checked]/choice:bg-on-tone group-has-[>:checked]/choice:text-tone',
          'group-data-disabled/choice:bg-on-surface group-data-disabled/choice:text-surface group-data-disabled/choice:shadow-none',
        ],
      },
      thin: {
        control: 'before:bg-on-surface/15 peer-[:hover:not([data-disabled])]:before:bg-on-surface/35 peer-checked:before:bg-tone/50',
        thumb: 'bg-on-surface text-surface shadow-none',
      },
    },
    controlSize: {
      lg: { root: '[--mz-box-size:1.25rem]' },
      xl: { root: '[--mz-box-size:1.5rem]' },
    },
  },
})
