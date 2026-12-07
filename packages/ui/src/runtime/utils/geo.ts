import type { GeoPermissibleObjects, GeoProjection } from 'd3-geo'
import type { ChartRow } from '../components/chart/chart'
import { geoArea, geoAzimuthalEqualArea, geoBounds, geoCentroid, geoEqualEarth, geoEquirectangular, geoMercator, geoNaturalEarth1, geoPath } from 'd3-geo'
import { readValue } from './chart'

/* ── GeoJSON, as much as a map needs ── */

/** A shape of GeoJSON. Areas are `Polygon` and `MultiPolygon`; lines and points are drawn as lines and nothing. */
export interface GeoGeometry {
  type: string
  coordinates?: unknown
  geometries?: GeoGeometry[]
}
/** One place of a GeoJSON `FeatureCollection`, such as a country or a state. */
export interface GeoFeature {
  type: 'Feature'
  /** What the world map of `@badelellc/ui/geo` keys by: ISO 3166-1 alpha-2. */
  id?: string | number
  properties: Record<string, any> | null
  geometry: GeoGeometry | null
}
export interface GeoFeatureCollection {
  type: 'FeatureCollection'
  features: GeoFeature[]
}
/** What joins a row of data to a place: a code such as `DE` or `DEU`, or a number. */
export type GeoKey = string | number
/** How the earth is laid flat. `auto` is Equal Earth for the world and, for a part of it, an equal-area view from above its middle. */
export type GeoProjectionName = 'auto' | 'equal-earth' | 'natural-earth' | 'mercator' | 'equirectangular' | 'azimuthal'
/** A field of a feature (`id` is the feature's own), or a function of it. */
export type GeoFeatureField = string | ((feature: GeoFeature) => GeoKey | undefined | null)

/** Keys are compared as text without case, so `de`, `DE` and a number are the same as written. */
export function geoKeyOf(key: unknown): string | undefined {
  return key === undefined || key === null || key === ''
    ? undefined
    : String(key).toUpperCase()
}

export function readFeature(feature: GeoFeature, field: GeoFeatureField): GeoKey | undefined {
  if (typeof field === 'function')
    return field(feature) ?? undefined
  if (field === 'id')
    return feature.id ?? feature.properties?.id ?? undefined
  return feature.properties?.[field] ?? undefined
}

/* ── Drawing ── */

/** Wide as a dashboard, so a tenth of a unit is less than a pixel. The height follows the shape. */
export const GEO_WIDTH = 1000

/**
 * d3-geo takes an outline clockwise, GeoJSON (RFC 7946) anticlockwise. Turned the wrong way a
 * polygon is the whole earth without it, so one that covers more than half of it is turned.
 */
function rewind(geometry: GeoGeometry): GeoGeometry {
  const turn = (rings: unknown[][]) => geoArea({ type: 'Polygon', coordinates: rings } as GeoPermissibleObjects) > 2 * Math.PI
    ? rings.map(ring => [...ring].reverse())
    : rings
  if (geometry.type === 'Polygon') {
    return {
      ...geometry,
      coordinates: turn(geometry.coordinates as unknown[][]),
    }
  }
  if (geometry.type === 'MultiPolygon') {
    return {
      ...geometry,
      coordinates: (geometry.coordinates as unknown[][][]).map(turn),
    }
  }
  if (geometry.type === 'GeometryCollection') {
    return {
      ...geometry,
      geometries: geometry.geometries?.map(rewind),
    }
  }
  return geometry
}

function projectionOf(name: GeoProjectionName, shapes: GeoPermissibleObjects): GeoProjection {
  if (name === 'equal-earth')
    return geoEqualEarth()
  if (name === 'natural-earth')
    return geoNaturalEarth1()
  if (name === 'mercator')
    return geoMercator()
  if (name === 'equirectangular')
    return geoEquirectangular()
  const [longitude, latitude] = geoCentroid(shapes)
  const [[west, south], [east, north]] = geoBounds(shapes)
  // Over the line at 180° the west is east of the east.
  const wide = (east - west + 360) % 360 || 360
  if (name === 'auto' && (wide > 150 || north - south > 90))
    return geoEqualEarth()
  return geoAzimuthalEqualArea().rotate([-longitude, -latitude])
}

/** A projection of d3-geo, such as `geoAlbersUsa()`, which is fitted to the box. Written out, so apps need no types of d3. */
export interface GeoProjectionLike {
  (point: [number, number]): [number, number] | null
  fitWidth: (width: number, object: any) => GeoProjectionLike
  stream: (stream: any) => any
}

export interface GeoShape {
  feature: GeoFeature
  /** For a `path`, in a box `GEO_WIDTH` wide. Empty for what has no area. */
  d: string
  /** Its middle in the box, for the tooltip of a place reached with the keys. */
  center: [number, number]
}
export interface GeoShapes {
  shapes: GeoShape[]
  /** Of the `svg`. */
  viewBox: string
  width: number
  height: number
}

/**
 * Features as paths in a box `GEO_WIDTH` wide and as high as their shape. Only maths, so the
 * server sends the same as the browser draws; places are rounded to a tenth, as the last digits
 * of sines differ between engines.
 */
export function geoShapes(features: GeoFeature[], projection: GeoProjectionName | GeoProjectionLike = 'auto'): GeoShapes {
  const turned = features.map(feature => feature.geometry
    ? {
        ...feature,
        geometry: rewind(feature.geometry),
      }
    : feature)
  const all = {
    type: 'FeatureCollection',
    features: turned.filter(feature => feature.geometry),
  } as GeoPermissibleObjects
  if (!turned.some(feature => feature.geometry)) {
    return {
      shapes: [],
      viewBox: `0 0 ${GEO_WIDTH} ${GEO_WIDTH / 2}`,
      width: GEO_WIDTH,
      height: GEO_WIDTH / 2,
    }
  }
  const flat = typeof projection === 'string'
    ? projectionOf(projection, all)
    : projection as unknown as GeoProjection
  flat.fitWidth(GEO_WIDTH, all)
  const path = geoPath(flat).digits(1)
  const round = (value: number): number => Math.round(value * 10) / 10
  const shapes = turned.map((feature) => {
    const d = feature.geometry
      ? path(feature as GeoPermissibleObjects) ?? ''
      : ''
    const [x, y] = d
      ? path.centroid(feature as GeoPermissibleObjects)
      : [Number.NaN, Number.NaN]
    return {
      feature,
      d,
      center: [
        round(x),
        round(y),
      ] as [number, number],
    }
  })
  const [[, top], [, bottom]] = path.bounds(all)
  // A pixel around, so the lines at the edges are not cut in half.
  const height = Math.ceil(bottom - Math.min(0, top))
  return {
    shapes,
    viewBox: `-1 ${Math.floor(Math.min(0, top)) - 1} ${GEO_WIDTH + 2} ${height + 2}`,
    width: GEO_WIDTH + 2,
    height: height + 2,
  }
}

/* ── Data on the map ── */

export interface GeoArea {
  /** As it is in the feature. */
  key: GeoKey
  /** Compared without case. */
  id: string
  name: string
  /** Of all its features together. */
  d: string
  center: [number, number]
  value: number | null
  /** The first row of `data` for it. */
  row?: ChartRow
}

/**
 * Places with the same key are one, and rows with the same key add up, so raw events can be
 * given. Places are in the order of their values, the largest first, as the keys walk them,
 * and those without a value after, by name.
 */
export function geoAreas(shapes: GeoShape[], data: ChartRow[], fields: { dataKey: string, value: string, featureKey: GeoFeatureField, featureName: GeoFeatureField }): GeoArea[] {
  const sums = new Map<string, { value: number | null, row: ChartRow }>()
  for (const row of data) {
    const id = geoKeyOf(row[fields.dataKey])
    if (id === undefined)
      continue
    const value = readValue(row[fields.value])
    const sum = sums.get(id)
    if (!sum)
      sums.set(id, { value, row })
    else if (value !== null)
      sum.value = (sum.value ?? 0) + value
  }
  const areas = new Map<string, GeoArea>()
  for (const { feature, d, center } of shapes) {
    const key = readFeature(feature, fields.featureKey)
    const id = geoKeyOf(key)
    if (id === undefined || key === undefined || !d)
      continue
    const area = areas.get(id)
    if (area) {
      area.d += d
      continue
    }
    const sum = sums.get(id)
    areas.set(id, {
      key,
      id,
      name: String(readFeature(feature, fields.featureName) ?? key),
      d,
      center,
      value: sum?.value ?? null,
      row: sum?.row,
    })
  }
  return [
    ...areas.values(),
  ].sort((a, b) => a.value === null || b.value === null
    ? (a.value === null
        ? 1
        : 0) - (b.value === null
        ? 1
        : 0) || (a.name < b.name
        ? -1
        : a.name > b.name
          ? 1
          : 0)
    : b.value - a.value)
}

/** How values become colour: in equal parts of the range, of its logarithm, or in groups of as many places. */
export type GeoScale = 'linear' | 'log' | 'quantile'

export interface GeoScaleOptions {
  scale?: GeoScale
  /** Where the colours begin. The smallest value, or 0 when none is below it. */
  min?: number
  /** Where they end. The largest value. */
  max?: number
  /** Colours in this many steps. `quantile` always has steps, 5 when not set. */
  steps?: number
}
export interface GeoColorScale {
  /** From 0 to 1, rounded to four places for hydration. */
  heat: (value: number) => number
  low: number
  high: number
  /** Values where a step begins, after the first. Only with steps. */
  breaks: number[]
}

const round4 = (value: number): number => Math.round(value * 10_000) / 10_000

/**
 * How strong the colour of a value is. Web traffic is mostly one or two countries and a long
 * tail, so `log` and `quantile` are there for when everything else would be pale.
 */
export function geoScale(values: number[], options: GeoScaleOptions = {}): GeoColorScale {
  const low = options.min ?? Math.min(0, ...values)
  const high = options.max ?? Math.max(low, ...values)
  const scale = options.scale ?? 'linear'
  if (scale === 'quantile') {
    const steps = Math.max(1, options.steps ?? 5)
    const sorted = values.filter(value => value >= low && value <= high).sort((a, b) => a - b)
    const breaks = Array.from({ length: steps - 1 }, (_, step) => sorted[Math.floor((step + 1) * sorted.length / steps)])
      .filter((value): value is number => value !== undefined)
    return {
      heat: value => round4((breaks.filter(limit => value >= limit).length + 1) / (breaks.length + 1)),
      low,
      high,
      breaks,
    }
  }
  const position = scale === 'log'
    ? (value: number) => Math.log10(1 + Math.max(0, value - low)) / Math.log10(1 + (high - low) || 10)
    : (value: number) => high > low
        ? (value - low) / (high - low)
        : 1
  const steps = options.steps && options.steps > 0
    ? options.steps
    : undefined
  const valueAt = (share: number): number => scale === 'log'
    ? low + (1 + (high - low)) ** share - 1
    : low + share * (high - low)
  return {
    heat: (value) => {
      const clamped = Math.max(0, Math.min(1, position(value)))
      return round4(steps && clamped > 0
        ? Math.ceil(clamped * steps) / steps
        : clamped)
    },
    low,
    high,
    breaks: steps
      ? Array.from({ length: steps - 1 }, (_, step) => valueAt((step + 1) / steps))
      : [],
  }
}
