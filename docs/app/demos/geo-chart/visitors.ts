import { world } from '@badelellc/ui/geo'

/** Made-up visitors of a week, by country (ISO 3166-1 alpha-2), as an analytics service sends them. */
export const visitors = [
  { country: 'US', visitors: 48_210 },
  { country: 'DE', visitors: 21_870 },
  { country: 'GB', visitors: 15_430 },
  { country: 'IN', visitors: 13_960 },
  { country: 'FR', visitors: 9_820 },
  { country: 'BR', visitors: 8_740 },
  { country: 'CA', visitors: 7_310 },
  { country: 'JP', visitors: 6_480 },
  { country: 'NL', visitors: 5_920 },
  { country: 'TR', visitors: 5_210 },
  { country: 'AU', visitors: 4_870 },
  { country: 'ES', visitors: 4_330 },
  { country: 'PL', visitors: 3_640 },
  { country: 'IT', visitors: 3_420 },
  { country: 'SE', visitors: 2_910 },
  { country: 'MX', visitors: 2_480 },
  { country: 'SG', visitors: 2_160 },
  { country: 'KR', visitors: 1_970 },
  { country: 'ID', visitors: 1_620 },
  { country: 'CH', visitors: 1_540 },
  { country: 'ZA', visitors: 1_180 },
  { country: 'AR', visitors: 960 },
  { country: 'NG', visitors: 870 },
  { country: 'EG', visitors: 640 },
  { country: 'NO', visitors: 610 },
  { country: 'CN', visitors: 580 },
  { country: 'FI', visitors: 470 },
  { country: 'NZ', visitors: 420 },
  { country: 'KE', visitors: 310 },
  { country: 'CL', visitors: 280 },
  { country: 'RU', visitors: 240 },
  { country: 'MA', visitors: 190 },
  { country: 'PT', visitors: 1_250 },
  { country: 'AE', visitors: 1_040 },
  { country: 'VN', visitors: 720 },
  { country: 'CO', visitors: 530 },
]

/** The names of the world map, for a list beside it. */
export const countryNames: Record<string, string> = Object.fromEntries(world.features.map(feature => [feature.id, feature.properties?.name]))
