import type { EncodedCountry } from '../src/runtime/geo/decode'
/**
 * Writes the world map of `@badelellc/ui/geo` to `src/runtime/geo/world.ts`, from Natural Earth's
 * Admin 0 countries (public domain, https://www.naturalearthdata.com/about/terms-of-use/).
 * Run with `pnpm gen:world`. The release is pinned, so the output only changes with it.
 *
 * - The 1:110m countries, with places at a tenth of a degree: at the width of a dashboard
 *   a pixel is about a third of one.
 * - Countries that 1:110m leaves out (Singapore, Malta, Bahrain …) from 1:50m, at a
 *   hundredth, so that a country in the data has a place on the map.
 * - Keyed by ISO 3166-1: `id` is alpha-2, the properties also have alpha-3 and numeric.
 *   Natural Earth's own codes have `-99` for France and Norway; its `_EH` ones are used.
 *   Northern Cyprus and Somaliland have no code and are drawn as part of Cyprus and
 *   Somalia, which is where data keyed by ISO counts them.
 * - Antarctica is a separate export: a dashboard has no visitors there, and it would take a
 *   sixth of the height.
 */
import { writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { geoArea } from 'd3-geo'

const RELEASE = 'v5.1.2'
const SOURCE = (scale: string): string => `https://raw.githubusercontent.com/nvkelso/natural-earth-vector/${RELEASE}/geojson/ne_${scale}_admin_0_countries.geojson`

type Ring = [number, number][]
interface Source {
  properties: Record<string, any>
  geometry: { type: 'Polygon', coordinates: Ring[] } | { type: 'MultiPolygon', coordinates: Ring[][] }
}

/** Natural Earth's long names, except where they are a title or two names. */
const NAMES: Record<string, string> = {
  SZ: 'Eswatini',
  FK: 'Falkland Islands',
}
/** No code of their own: drawn as part of this one. */
const PART_OF: Record<string, string> = {
  'N. Cyprus': 'CY',
  'Somaliland': 'SO',
}
/** Kosovo has a code in use (`XK`) and none in ISO. */
const CODES: Record<string, { iso_a3?: string, iso_n3?: string }> = {
  XK: { iso_a3: 'XKX' },
}

async function load(scale: string): Promise<Source[]> {
  const response = await fetch(SOURCE(scale))
  if (!response.ok)
    throw new Error(`${SOURCE(scale)}: ${response.status}`)
  return (await response.json()).features
}

function polygonsOf(geometry: Source['geometry']): Ring[][] {
  return geometry.type === 'Polygon'
    ? [geometry.coordinates]
    : geometry.coordinates
}

/** Places rounded, the same place twice in a row once, and rings that are no longer a shape left out. */
function simplify(polygons: Ring[][], digits: number): Ring[][] {
  const factor = 10 ** digits
  const round = (value: number): number => Math.round(value * factor) / factor
  return polygons.flatMap((polygon) => {
    const simplified = polygon.map((ring) => {
      const out: Ring = []
      for (const [x, y] of ring) {
        const last = out.at(-1)
        const place: [number, number] = [
          round(x),
          round(y),
        ]
        if (!last || last[0] !== place[0] || last[1] !== place[1])
          out.push(place)
      }
      return out.length >= 4
        ? out
        : undefined
    })
    // Without its outline a polygon is nothing, and a hole does not become one.
    if (!simplified[0])
      return []
    const rings = simplified.filter(ring => ring !== undefined)
    // d3-geo takes the outline clockwise. Turned the other way it would be the whole earth without it.
    const area = geoArea({ type: 'Polygon', coordinates: rings })
    return [
      area > 2 * Math.PI
        ? rings.map(ring => [...ring].reverse())
        : rings,
    ]
  })
}

interface Country {
  id: string
  name: string
  iso_a3?: string
  iso_n3?: string
  polygons: Ring[][]
}

function codeOf(value: unknown): string | undefined {
  return typeof value === 'string' && value !== '-99'
    ? value
    : undefined
}

function read(features: Source[], digits: number, countries: Map<string, Country>, only?: (id: string) => boolean): void {
  for (const { properties: p, geometry } of features) {
    const id = PART_OF[p.NAME] ?? codeOf(p.ISO_A2_EH)
    if (!id || id === 'AQ' || (only && !only(id)))
      continue
    const polygons = simplify(polygonsOf(geometry), digits)
    if (!polygons.length)
      continue
    const country = countries.get(id)
    if (country) {
      country.polygons.push(...polygons)
      continue
    }
    countries.set(id, {
      id,
      name: NAMES[id] ?? p.NAME_LONG,
      iso_a3: codeOf(p.ISO_A3_EH),
      iso_n3: codeOf(p.ISO_N3_EH),
      ...CODES[id],
      polygons,
    })
  }
}

/** As `src/runtime/geo/decode.ts` reads it. */
function encode(country: Country): EncodedCountry {
  const ringText = (ring: Ring): string => {
    const isTenths = (value: number): boolean => Math.abs(Math.round(value * 10) - value * 10) < 1e-6
    const factor = ring.every(([x, y]) => isTenths(x) && isTenths(y))
      ? 10
      : 100
    let lastX = 0
    let lastY = 0
    const steps = ring.flatMap(([x, y]) => {
      const X = Math.round(x * factor)
      const Y = Math.round(y * factor)
      const step = [X - lastX, Y - lastY]
      lastX = X
      lastY = Y
      return step
    })
    return [factor, ...steps].join(',')
  }
  return [
    country.id,
    country.name,
    country.iso_a3 ?? '',
    country.iso_n3 ?? '',
    country.polygons.map(polygon => polygon.map(ringText).join(';')).join('|'),
  ]
}

const small = await load('110m')
const large = await load('50m')
const countries = new Map<string, Country>()
read(small, 1, countries)
const inSmall = new Set(countries.keys())
// Territories of a country that is already there (Australia's islands) stay out: the country has its shape.
read(large, 2, countries, id => !inSmall.has(id))

const antarctica = encode({
  id: 'AQ',
  name: 'Antarctica',
  iso_a3: 'ATA',
  iso_n3: '010',
  polygons: simplify(polygonsOf(small.find(feature => feature.properties.ISO_A2_EH === 'AQ')!.geometry), 1),
})

const file = resolve(dirname(fileURLToPath(import.meta.url)), '../src/runtime/geo/world.ts')
writeFileSync(file, `// Written by scripts/gen-world.ts from Natural Earth ${RELEASE} (public domain): 1:110m Admin 0
// countries, with those that 1:110m leaves out from 1:50m. Do not edit; run \`pnpm gen:world\`.
import type { GeoFeature, GeoFeatureCollection } from '../utils/geo'
import { decodeCountries } from './decode'

/** Countries of the world without Antarctica, keyed by ISO 3166-1 alpha-2 in \`id\`, with \`name\`, \`iso_a2\`, \`iso_a3\` and \`iso_n3\`. */
export const world: GeoFeatureCollection = /* @__PURE__ */ decodeCountries(${JSON.stringify([
  ...countries.values(),
].map(encode))})

/** Left out of \`world\`. Add it with \`{ ...world, features: [...world.features, antarctica] }\`. */
export const antarctica: GeoFeature = /* @__PURE__ */ decodeCountries([${JSON.stringify(antarctica)}]).features[0]!
`)
console.log(`wrote ${file}: ${countries.size} countries`)
