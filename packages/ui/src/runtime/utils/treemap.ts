/** A box in a treemap, in the units of the box it was laid out in. */
export interface TreemapBox {
  x: number
  y: number
  w: number
  h: number
}

/** How far the boxes of a row are from squares: 1 when they all are, more the longer they get. */
function worst(row: number[], side: number): number {
  const sum = row.reduce((total, area) => total + area, 0)
  const most = Math.max(...row)
  const least = Math.min(...row)
  return Math.max(side * side * most / (sum * sum), sum * sum / (side * side * least))
}

/**
 * Boxes for the values, as close to squares as they can be, filling `width` by `height`: the
 * squarified layout of Bruls, Huizing and van Wijk. The largest are placed first, at the top
 * and the start, and the boxes come back in the order of the values. Nothing and less than
 * nothing get an empty box.
 */
export function squarify(values: number[], width: number, height: number): TreemapBox[] {
  const boxes: TreemapBox[] = values.map(() => ({ x: 0, y: 0, w: 0, h: 0 }))
  const total = values.reduce((sum, value) => sum + Math.max(0, value), 0)
  if (!(total > 0) || !(width > 0) || !(height > 0))
    return boxes
  const scale = width * height / total
  const order = values
    .map((value, index) => ({ index, area: Math.max(0, value) * scale }))
    .filter(item => item.area > 0)
    .sort((a, b) => b.area - a.area || a.index - b.index)

  let x = 0
  let y = 0
  let w = width
  let h = height
  let row: typeof order = []

  function place(): void {
    const sum = row.reduce((total, item) => total + item.area, 0)
    if (w >= h) {
      // A column at the start, as wide as the row needs.
      const across = sum / h
      let at = y
      for (const item of row) {
        const down = item.area / across
        boxes[item.index] = { x, y: at, w: across, h: down }
        at += down
      }
      x += across
      w -= across
    }
    else {
      // A row along the top.
      const down = sum / w
      let at = x
      for (const item of row) {
        const across = item.area / down
        boxes[item.index] = { x: at, y, w: across, h: down }
        at += across
      }
      y += down
      h -= down
    }
    row = []
  }

  for (const item of order) {
    const side = Math.min(w, h)
    const areas = row.map(entry => entry.area)
    if (row.length && worst([...areas, item.area], side) > worst(areas, side))
      place()
    row.push(item)
  }
  if (row.length)
    place()
  return boxes
}
