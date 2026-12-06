import type { TWMergeConfig } from 'tailwind-variants/config'
import { createTV } from 'tailwind-variants/config'

type ClassItem = string | false | null | undefined

/**
 * What a component's `class` prop accepts: a string or a flat list of strings
 * (falsy entries are skipped, so `[active && 'font-bold']` works). The object
 * form of Vue's class binding is not accepted, because the merger works on
 * strings. Deliberately not recursive: provider defaults hold props in reactive
 * state, and a recursive type there exceeds TypeScript's depth limit.
 */
export type ClassValue = ClassItem | ClassItem[]

/**
 * The class merger has to know about every utility this library adds to
 * Tailwind (see css/index.css). Without this, `text-label-md` would be
 * mistaken for a text colour and dropped next to `text-on-primary`, and a
 * consumer's `class="rounded-none"` could not override `rounded-pill`.
 */
const TYPE_SCALE = [
  'display',
  'headline',
  'title',
  'body',
  'label',
].flatMap(role =>
  ['lg', 'md', 'sm'].map(size => `${role}-${size}`),
)

export const twMergeConfig = {
  extend: {
    theme: {
      text: TYPE_SCALE,
      radius: ['pill'],
      blur: ['overlay'],
      animate: [
        'expand',
        'collapse',
        'fade-in',
        'fade-out',
        'dialog-in',
        'dialog-out',
        'slide-in',
        'slide-out',
        'pop-in',
        'pop-out',
        'rise-in',
        'shift-in',
        'shift-out',
        'snackbar-in',
        'snackbar-out',
        'spinner-turn',
        'spinner-dash',
        'caret',
        'chart-reveal',
        'chart-grow',
        'chart-sweep',
        'progress-long',
        'progress-short',
        'skeleton-pulse',
        'skeleton-wave',
        'empty-pop',
        'empty-wave',
        'marquee-x',
        'marquee-y',
      ],
      shadow: [
        'elevation-1',
        'elevation-2',
        'elevation-3',
        'elevation-4',
        'elevation-5',
      ],
      ease: [
        'standard',
        'standard-accelerate',
        'standard-decelerate',
        'emphasized',
        'emphasized-accelerate',
        'emphasized-decelerate',
      ],
    },
    classGroups: {
      'opacity': [
        {
          opacity: ['hover', 'focus', 'pressed', 'dragged'],
        },
      ],
      'tone': [
        {
          tone: [
            'primary',
            'secondary',
            'tertiary',
            'error',
            'success',
            'warning',
            'info',
            'neutral',
          ],
        },
      ],
      // Same group as Tailwind's `duration-*`, so either replaces the other.
      'duration': [
        {
          motion: [
            '75',
            '105',
            '150',
            '200',
            '300',
            '375',
          ],
        },
      ],
      'drop-elevation': [
        {
          'drop-elevation': ['1', '2', '3', '4', '5'],
        },
      ],
      'frame-mark': [
        {
          'frame-mark': [
            'plus',
            'dot',
            'circle',
            'square',
            'diamond',
          ],
        },
      ],
      'pattern': [
        {
          pattern: ['dots', 'grid', 'hatch', 'glow'],
        },
      ],
      'focus-ring': ['focus-ring'],
      'text-trim-cap': ['text-trim-cap'],
      'scrollbar-none': ['scrollbar-none'],
      'icon-symbols': ['icon-symbols'],
    },
    // Both are the shadow of the same thing, so either replaces the other.
    conflictingClassGroups: {
      'shadow': ['drop-elevation'],
      'drop-elevation': ['shadow', 'drop-shadow'],
      'drop-shadow': ['drop-elevation'],
      // A pattern is a background image.
      'pattern': ['bg-image'],
      'bg-image': ['pattern'],
    },
  },
} satisfies TWMergeConfig

/** `tv()` for recipes: variants + slots, with conflict-aware class merging. */
export const tv = createTV({ twMergeConfig })

export type { VariantProps } from 'tailwind-variants/config'
