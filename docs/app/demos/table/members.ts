/** Made-up members of a team, the same on every load. */
export interface Member {
  id: number
  name: string
  email: string
  role: 'Owner' | 'Admin' | 'Developer' | 'Viewer'
  status: 'Active' | 'Invited' | 'Suspended'
  country: string
  requests: number
  storage: number
  joined: Date
}

const FIRST = [
  'Ada',
  'Mira',
  'Deniz',
  'Jonas',
  'Leila',
  'Tomas',
  'Selin',
  'Arda',
  'Nora',
  'Emil',
  'Yara',
  'Kenji',
  'Lina',
  'Omar',
  'Ines',
  'Can',
  'Maya',
  'Felix',
  'Zeynep',
  'Hugo',
]
const LAST = [
  'Aydın',
  'Berg',
  'Costa',
  'Demir',
  'Eriksen',
  'Fischer',
  'Garcia',
  'Hansen',
  'Ito',
  'Jansen',
  'Kaya',
  'Laurent',
  'Moreau',
  'Novak',
  'Öztürk',
  'Petrov',
  'Quinn',
  'Rossi',
  'Şahin',
  'Tanaka',
]
const ROLES = [
  'Owner',
  'Admin',
  'Developer',
  'Developer',
  'Developer',
  'Viewer',
  'Viewer',
] as const
const STATUSES = [
  'Active',
  'Active',
  'Active',
  'Active',
  'Invited',
  'Suspended',
] as const
const COUNTRIES = [
  'Türkiye',
  'Germany',
  'Portugal',
  'Japan',
  'France',
  'Norway',
  'Italy',
  'Brazil',
]

/** Letters an address can have. */
const ASCII: Record<string, string> = {
  ı: 'i',
  ş: 's',
  ö: 'o',
  ü: 'u',
  ç: 'c',
  ğ: 'g',
}
const ascii = (text: string): string => text.toLowerCase().replace(/[ışöüçğ]/g, letter => ASCII[letter]!)

/** A little random, but the same each time. */
function random(seed: number): () => number {
  let state = seed
  return () => {
    state = (state * 1_103_515_245 + 12_345) % 2_147_483_648
    return state / 2_147_483_648
  }
}

export function members(count: number, seed = 7): Member[] {
  const next = random(seed)
  const pick = <V>(list: readonly V[]): V => list[Math.floor(next() * list.length)]!
  return Array.from({ length: count }, (_, index) => {
    const first = pick(FIRST)
    const last = pick(LAST)
    return {
      id: index + 1,
      name: `${first} ${last}`,
      email: `${ascii(first)}.${ascii(last)}@example.com`,
      role: index === 0
        ? 'Owner'
        : pick(ROLES.slice(1)),
      status: pick(STATUSES),
      country: pick(COUNTRIES),
      requests: Math.round(next() ** 3 * 250_000),
      storage: Math.round(next() * 400) / 10,
      joined: new Date(Date.UTC(2024, 0, 1) + Math.floor(next() * 700) * 86_400_000),
    }
  })
}
