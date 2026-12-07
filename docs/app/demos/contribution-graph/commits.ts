/** Made-up commits for the contribution graph demos, the same on the server and in the browser. */

/** A little noise that is always the same. */
function noise(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43_758.5453
  return x - Math.floor(x)
}

/** A year of commits up to `to`: quiet weekends, busy weeks, a holiday in the summer. */
export function commits(to = '2026-12-07', days = 365): { date: string, count: number }[] {
  const end = new Date(`${to}T00:00:00Z`).getTime()
  return Array.from({ length: days }, (_, back) => {
    const date = new Date(end - back * 86_400_000)
    const weekend = date.getUTCDay() === 0 || date.getUTCDay() === 6
    const holiday = date.getUTCMonth() === 7 && date.getUTCDate() < 20
    const busy = 0.5 + Math.sin(back / 23) * 0.5
    const chance = noise(back + 1)
    const count = holiday || chance < (weekend ? 0.75 : 0.2)
      ? 0
      : Math.round(noise(back + 400) * 9 * busy + 1)
    return {
      date: date.toISOString().slice(0, 10),
      count,
    }
  }).filter(day => day.count > 0)
}
