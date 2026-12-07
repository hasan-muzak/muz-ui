/**
 * `@badelellc/ui/geo` — the world for `MGeoChart`: countries from Natural Earth (public domain),
 * keyed by ISO 3166-1. A separate entry, as it is about 25 KB compressed and only a world
 * map needs it; a map of the app's own regions passes its own GeoJSON.
 */
export type { GeoFeature, GeoFeatureCollection, GeoKey } from '../utils/geo'
export { antarctica, world } from './world'
