/** A page, or the place of pages that are left out. */
export type PageItem = number | 'gap-start' | 'gap-end'

/**
 * The pages to show a button for: the first and the last one, `siblings` on each side of
 * `page`, and gaps for the rest. Always as many items once there are enough pages, so the
 * buttons do not move under the pointer while someone clicks through them.
 */
export function pageItems(page: number, pages: number, siblings = 1): PageItem[] {
  const count = Math.max(1, Math.floor(pages))
  const near = Math.max(0, Math.floor(siblings))
  const range = (from: number, to: number): number[] => Array.from({
    length: Math.max(0, to - from + 1),
  }, (_, index) => from + index)
  // The first and last page, two gaps and the pages around the current one.
  if (count <= near * 2 + 5)
    return range(1, count)
  const current = Math.min(Math.max(1, Math.round(page)), count)
  const start = Math.max(Math.min(current - near, count - near * 2 - 2), 3)
  const end = Math.min(Math.max(current + near, near * 2 + 3), count - 2)
  return [
    1,
    // A gap of one page would take as much room as that page.
    start > 3
      ? 'gap-start'
      : 2,
    ...range(start, end),
    end < count - 2
      ? 'gap-end'
      : count - 1,
    count,
  ]
}

/** How many pages `total` things make. Always one, also when there is nothing. */
export function pageCount(total: number | undefined, pageSize: number): number {
  return Math.max(1, Math.ceil((total ?? 0) / Math.max(1, pageSize)))
}
