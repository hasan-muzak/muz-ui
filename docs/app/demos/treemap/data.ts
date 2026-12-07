/** Kilobytes of a made-up app's bundle, by folder. */
export const bundle = [
  {
    label: 'node_modules',
    children: [
      { label: 'vue', value: 112 },
      { label: 'reka-ui', value: 86 },
      { label: '@vueuse/core', value: 41 },
      { label: 'shiki', value: 64 },
      { label: 'date-fns', value: 22 },
      { label: 'zod', value: 18 },
      { label: 'nanoid', value: 2 },
    ],
  },
  {
    label: 'src',
    children: [
      { label: 'pages', value: 74 },
      { label: 'components', value: 58 },
      { label: 'stores', value: 16 },
      { label: 'utils', value: 9 },
    ],
  },
  { label: 'assets', value: 46 },
  { label: 'locales', value: 12 },
]

/** Revenue by region, in dollars. */
export const regions = [
  { label: 'North America', value: 4_820_000 },
  { label: 'Europe', value: 3_140_000 },
  { label: 'Asia Pacific', value: 2_210_000 },
  { label: 'Latin America', value: 690_000 },
  { label: 'Middle East', value: 410_000 },
  { label: 'Africa', value: 160_000 },
]
