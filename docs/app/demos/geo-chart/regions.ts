import type { GeoFeatureCollection } from '@badelellc/ui'

/**
 * A made-up country of six regions, as an app would load from its own GeoJSON file: outlines
 * anticlockwise, as RFC 7946 has them, and a `code` to join on.
 */
const corners = [
  [
    [8.0, 47.2],
    [9.9, 47.0],
    [11.8, 47.4],
    [13.4, 47.1],
  ],
  [
    [7.6, 48.9],
    [9.7, 49.3],
    [12.1, 48.8],
    [13.9, 49.2],
  ],
  [
    [8.3, 50.6],
    [10.1, 50.4],
    [11.7, 50.9],
    [13.2, 50.5],
  ],
] as const
const names = [
  ['Southmark', 'Riverlands', 'Highfold'],
  ['Westvale', 'Midhollow', 'Eastreach'],
]

export const regions: GeoFeatureCollection = {
  type: 'FeatureCollection',
  features: names.flatMap((row, r) => row.map((name, c) => ({
    type: 'Feature' as const,
    properties: { name, code: `R${r}${c}` },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          corners[r]![c]!,
          corners[r]![c + 1]!,
          corners[r + 1]![c + 1]!,
          corners[r + 1]![c]!,
          corners[r]![c]!,
        ],
      ],
    },
  }))),
}

/** Made-up orders of a month, by region. */
export const orders = [
  { region: 'R10', orders: 1_840 },
  { region: 'R11', orders: 1_210 },
  { region: 'R00', orders: 960 },
  { region: 'R12', orders: 530 },
  { region: 'R01', orders: 310 },
]
