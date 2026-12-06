import type { GeoFeatureCollection } from '../utils/geo'

/**
 * A country as `scripts/gen-world.ts` writes it: alpha-2, name, alpha-3, numeric, shape.
 * The shape is polygons apart by `|`, their rings by `;`. A ring is how many parts of a
 * degree its numbers are, then the first place and the steps to each next one, as whole
 * numbers: half the size of GeoJSON after compression, and as exact.
 */
export type EncodedCountry = [a2: string, name: string, a3: string, n3: string, shape: string]

function ringOf(text: string): [number, number][] {
  const [factor, ...steps] = text.split(',').map(Number)
  const ring: [number, number][] = []
  let x = 0
  let y = 0
  for (let at = 0; at < steps.length; at += 2) {
    x += steps[at]!
    y += steps[at + 1]!
    ring.push([x / factor!, y / factor!])
  }
  return ring
}

export function decodeCountries(countries: EncodedCountry[]): GeoFeatureCollection {
  return {
    type: 'FeatureCollection',
    features: countries.map(([a2, name, a3, n3, shape]) => {
      const polygons = shape.split('|').map(polygon => polygon.split(';').map(ringOf))
      return {
        type: 'Feature',
        id: a2,
        properties: {
          name,
          iso_a2: a2,
          ...(a3 && { iso_a3: a3 }),
          ...(n3 && { iso_n3: n3 }),
        },
        geometry: polygons.length === 1
          ? { type: 'Polygon', coordinates: polygons[0] }
          : { type: 'MultiPolygon', coordinates: polygons },
      }
    }),
  }
}
