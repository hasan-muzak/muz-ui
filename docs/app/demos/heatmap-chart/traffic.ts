/** Made-up data for the heatmap demos, the same on the server and in the browser. */
export const DAYS = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
]
export const HOURS = Array.from({ length: 24 }, (_, hour) => hour)

/** A little noise that is always the same. */
function noise(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43_758.5453
  return x - Math.floor(x)
}

/** Requests by hour and day: busy in office hours, quiet at night and at the weekend. */
export function requests(): { day: string, hour: number, requests: number }[] {
  return DAYS.flatMap((day, d) => HOURS.map((hour) => {
    const office = Math.exp(-((hour - 14) ** 2) / 18)
    const evening = Math.exp(-((hour - 21) ** 2) / 6) * 0.45
    const weekend = d >= 5
      ? 0.45
      : 1
    const base = 120 + 2_400 * (office * weekend + evening)
    return {
      day,
      hour,
      requests: Math.round(base * (0.85 + noise(d * 24 + hour) * 0.3)),
    }
  }))
}

/** Change against last week, in percent, by hour and day. */
export function change(): { day: string, hour: number, change: number }[] {
  return DAYS.flatMap((day, d) => HOURS.filter(hour => hour % 2 === 0).map((hour) => {
    const trend = d < 3
      ? 6
      : -5
    return { day, hour, change: Math.round((trend + (noise(d * 31 + hour) - 0.5) * 36) * 10) / 10 }
  }))
}

/** Deploys a day for a year of weeks, from a Monday: some days none. */
export function deploys(weeks = 26): { date: Date, week: number, weekday: string, deploys: number }[] {
  const start = Date.UTC(2026, 5, 1)
  return Array.from({ length: weeks * 7 }, (_, index) => {
    const date = new Date(start + index * 86_400_000)
    const weekday = DAYS[index % 7]!
    const busy = index % 7 >= 5
      ? 0.2
      : 1
    const r = noise(index + 7)
    return {
      date,
      week: Math.floor(index / 7),
      weekday,
      deploys: r < 0.3
        ? 0
        : Math.round(r * 9 * busy),
    }
  })
}
