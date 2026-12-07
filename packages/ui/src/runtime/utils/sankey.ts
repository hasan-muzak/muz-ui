/** A link as given: from one node to another, with how much goes along it. */
export interface SankeyInput {
  source: string | number
  target: string | number
  value: number
}

export interface SankeyNodeBox {
  key: string | number
  /** In the order nodes were first met: the colour they take. */
  order: number
  /** From 0, the first column. */
  column: number
  /** What goes in, or out when more does. */
  value: number
  x: number
  y: number
  /** Its height: the value on the scale. */
  h: number
}

export interface SankeyLinkBox {
  /** Of the links as given. */
  index: number
  source: SankeyNodeBox
  target: SankeyNodeBox
  value: number
  /** Where it leaves the source and reaches the target, at its top. */
  sy: number
  ty: number
  /** How thick it is. */
  w: number
}

export interface SankeyLayout {
  nodes: SankeyNodeBox[]
  links: SankeyLinkBox[]
  columns: number
}

/**
 * Nodes in columns and the links between them as bands, as thick as what flows. A node is
 * in the column after the furthest of the nodes that flow into it, and one that nothing
 * leaves is in the last. Each column is ordered a few times by where its links come from
 * and go to, so they cross less. Links that would go back, in a loop, are left out.
 */
export function sankeyLayout(input: SankeyInput[], options: {
  /** In the order to meet them first, before those of the links. */
  keys?: (string | number)[]
  width: number
  height: number
  nodeWidth: number
  gap: number
}): SankeyLayout {
  const { width, height, nodeWidth, gap } = options
  const byKey = new Map<string | number, SankeyNodeBox>()
  const ins = new Map<string | number, number>()
  const outs = new Map<string | number, number>()
  function nodeOf(key: string | number): SankeyNodeBox {
    let node = byKey.get(key)
    if (!node) {
      node = {
        key,
        order: byKey.size,
        column: 0,
        value: 0,
        x: 0,
        y: 0,
        h: 0,
      }
      byKey.set(key, node)
    }
    return node
  }
  for (const key of options.keys ?? [])
    nodeOf(key)
  const given = input
    .map((link, index) => ({
      index,
      source: link.source,
      target: link.target,
      value: Math.max(0, Number(link.value) || 0),
    }))
    .filter(link => link.value > 0 && link.source !== link.target)
  for (const link of given) {
    nodeOf(link.source)
    nodeOf(link.target)
  }

  // Columns: the longest way from a node nothing flows into. A loop stops growing after as many steps as there are nodes.
  const nodes = [
    ...byKey.values(),
  ]
  for (let step = 0; step < nodes.length; step++) {
    let moved = false
    for (const link of given) {
      const source = byKey.get(link.source)!
      const target = byKey.get(link.target)!
      if (target.column < source.column + 1 && source.column + 1 < nodes.length) {
        target.column = source.column + 1
        moved = true
      }
    }
    if (!moved)
      break
  }
  const links = given.filter(link => byKey.get(link.target)!.column > byKey.get(link.source)!.column)
  for (const link of links) {
    outs.set(link.source, (outs.get(link.source) ?? 0) + link.value)
    ins.set(link.target, (ins.get(link.target) ?? 0) + link.value)
  }
  const used = nodes.filter(node => outs.has(node.key) || ins.has(node.key))
  if (!used.length)
    return { nodes: [], links: [], columns: 0 }
  const columns = Math.max(...used.map(node => node.column)) + 1
  for (const node of used) {
    node.value = Math.max(ins.get(node.key) ?? 0, outs.get(node.key) ?? 0)
    // Where the flow ends, at the end.
    if (!outs.has(node.key))
      node.column = columns - 1
  }

  const stacks: SankeyNodeBox[][] = Array.from({ length: columns }, () => [])
  for (const node of used)
    stacks[node.column]!.push(node)
  // One scale for all, so that the fullest column fills the height.
  const scale = Math.min(...stacks.filter(stack => stack.length).map(stack =>
    Math.max(0, height - (stack.length - 1) * gap) / stack.reduce((sum, node) => sum + node.value, 0)))
  for (const node of used) {
    node.h = node.value * scale
    node.x = columns > 1
      ? node.column * (width - nodeWidth) / (columns - 1)
      : (width - nodeWidth) / 2
  }

  function stack(column: SankeyNodeBox[]): void {
    const total = column.reduce((sum, node) => sum + node.h, 0) + (column.length - 1) * gap
    let y = Math.max(0, (height - total) / 2)
    for (const node of column) {
      node.y = y
      y += node.h + gap
    }
  }
  stacks.forEach(stack)

  const middle = (node: SankeyNodeBox): number => node.y + node.h / 2
  /** The mean height of the nodes at the other ends, by how much flows. */
  function centre(node: SankeyNodeBox, from: 'source' | 'target'): number {
    let sum = 0
    let weight = 0
    for (const link of links) {
      const here = from === 'source'
        ? link.target
        : link.source
      if (here !== node.key)
        continue
      const there = byKey.get(from === 'source'
        ? link.source
        : link.target)!
      sum += middle(there) * link.value
      weight += link.value
    }
    return weight
      ? sum / weight
      : middle(node)
  }
  for (let pass = 0; pass < 6; pass++) {
    const order = pass % 2
      ? [...stacks].reverse()
      : stacks
    for (const column of order) {
      const wanted = new Map(column.map(node => [
        node,
        centre(node, pass % 2
          ? 'target'
          : 'source'),
      ]))
      column.sort((a, b) => wanted.get(a)! - wanted.get(b)! || a.order - b.order)
      stack(column)
    }
  }

  // Where each link leaves and arrives: in the order of the heights at its other end.
  const boxes: SankeyLinkBox[] = links.map(link => ({
    index: link.index,
    source: byKey.get(link.source)!,
    target: byKey.get(link.target)!,
    value: link.value,
    sy: 0,
    ty: 0,
    w: link.value * scale,
  }))
  for (const node of used) {
    let out = node.y
    for (const link of boxes.filter(box => box.source === node).sort((a, b) => a.target.y - b.target.y || a.index - b.index)) {
      link.sy = out
      out += link.w
    }
    let into = node.y
    for (const link of boxes.filter(box => box.target === node).sort((a, b) => a.source.y - b.source.y || a.index - b.index)) {
      link.ty = into
      into += link.w
    }
  }
  return { nodes: used, links: boxes, columns }
}

/** A band from the end of its source to the start of its target, bending halfway. */
export function sankeyPath(link: SankeyLinkBox, nodeWidth: number): string {
  const x0 = round(link.source.x + nodeWidth)
  const x1 = round(link.target.x)
  const xm = round((x0 + x1) / 2)
  const y0 = round(link.sy)
  const y1 = round(link.ty)
  const w = round(link.w)
  return `M${x0} ${y0}C${xm} ${y0} ${xm} ${y1} ${x1} ${y1}L${x1} ${round(y1 + w)}C${xm} ${round(y1 + w)} ${xm} ${round(y0 + w)} ${x0} ${round(y0 + w)}Z`
}

function round(value: number): number {
  return Math.round(value * 100) / 100
}
