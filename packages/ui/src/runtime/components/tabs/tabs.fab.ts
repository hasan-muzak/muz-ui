import { tv } from '../../utils/tv'
import { tabsNormal } from './tabs.normal'

/**
 * Fab tabs (fabkit `TabList` and `Tab`). On a line, a tab is the secondary text colour, the
 * primary on hover and when selected, with a 2px mark in the text colour under it. As boxes
 * (`tonal`) they are fabkit's pills: a 5% wash, a 15% line and bold text, 16px apart; the
 * selected one is filled with the strong fill (white on a dark page) and its text is inverse.
 * `segmented` keeps the pills in one track. Heights 28 / 32 / 40 / 48 / 56.
 */
export const tabsFab = tv({
  extend: tabsNormal,
  slots: {
    tab: [
      'tracking-[0.02em]',
      'text-on-surface-variant transition-[background-color,border-color,color] motion-75 ease-[cubic-bezier(0.45,0,0.55,1)] hover:text-on-surface',
      'data-disabled:text-on-surface-variant data-disabled:opacity-50',
    ],
    scroll: 'rounded-xs hover:bg-on-surface/15',
  },
  variants: {
    variant: {
      primary: {
        tab: 'current:text-on-surface',
        indicator: 'bg-on-surface forced-colors:bg-[Highlight]',
      },
      secondary: {
        tab: 'current:text-on-surface',
        indicator: 'bg-on-surface forced-colors:bg-[Highlight]',
      },
      // fabkit pills
      tonal: {
        tab: [
          'rounded-full border border-on-surface/15 bg-on-surface/5 font-bold text-on-surface hover:border-outline',
          'current:border-transparent current:text-inverse-on-surface current:hover:border-transparent current:hover:text-inverse-on-surface',
        ],
        indicator: 'inset-0 rounded-[inherit] bg-inverse-surface group-hover/tab:bg-inverse-surface/65 group-active/tab:bg-inverse-surface forced-colors:border-2 forced-colors:border-[Highlight] forced-colors:bg-transparent',
      },
      segmented: {
        bar: 'rounded-full border border-on-surface/15 bg-on-surface/5 forced-colors:border',
        list: 'rounded-[inherit] p-0.5',
        tab: 'rounded-full font-bold text-on-surface current:text-inverse-on-surface current:hover:text-inverse-on-surface',
        indicator: 'inset-0 rounded-[inherit] bg-inverse-surface shadow-none ring-0 group-hover/tab:bg-inverse-surface/65 forced-colors:border-2 forced-colors:border-[Highlight] forced-colors:bg-transparent',
      },
    },
    boxed: {
      false: { header: 'before:border-outline-variant' },
    },
  },
  compoundVariants: [
    // Pills stand apart, as fabkit's 12px (sm) and 16px (md) gaps.
    {
      variant: 'tonal',
      class: { list: 'gap-3' },
    },
    {
      variant: 'tonal',
      size: ['md', 'lg', 'xl'],
      class: { list: 'gap-4' },
    },
    // Heights of a pill: fabkit's 32 (sm) and 40 (md), and the steps around them.
    {
      boxed: true,
      size: 'xs',
      class: { tab: 'h-7 px-3' },
    },
    {
      boxed: true,
      size: 'sm',
      // fabkit Tab--sm keeps the 14px type of md.
      class: { tab: 'h-8 px-4 text-sm/[1.4]' },
    },
    {
      boxed: true,
      size: 'md',
      class: { tab: 'h-10 px-5' },
    },
    {
      boxed: true,
      size: 'lg',
      class: { tab: 'h-12 px-6' },
    },
    {
      boxed: true,
      size: 'xl',
      class: { tab: 'h-14 px-7' },
    },
    // In a track, a pill is the track's height less its padding.
    {
      variant: 'segmented',
      size: 'xs',
      class: { tab: 'h-6 px-2.5' },
    },
    {
      variant: 'segmented',
      size: 'sm',
      class: { tab: 'h-7 px-3.5' },
    },
    {
      variant: 'segmented',
      size: 'md',
      class: { tab: 'h-9 px-4' },
    },
    {
      variant: 'segmented',
      size: 'lg',
      class: { tab: 'h-11 px-5' },
    },
    {
      variant: 'segmented',
      size: 'xl',
      class: { tab: 'h-13 px-6' },
    },
    // On a line: fabkit's 40px tab.
    {
      boxed: false,
      size: 'sm',
      class: { tab: 'h-8 px-3' },
    },
    {
      boxed: false,
      size: 'md',
      class: { tab: 'h-10 px-4' },
    },
  ],
})
