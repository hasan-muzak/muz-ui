import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, geoAreas, geoScale, geoShapes, MBarList, MGeoChart } from '../src/runtime'
import { antarctica, world } from '../src/runtime/geo'
import { withMuz } from './overlay-utils'

afterEach(() => {
  document.body.innerHTML = ''
})

/** Three squares side by side, in GeoJSON's own winding (anticlockwise), as an app's file would be. */
function square(id: string, west: number, extra: Record<string, unknown> = {}) {
  return {
    type: 'Feature' as const,
    id,
    properties: {
      name: `Region ${id}`,
      code: id.toLowerCase(),
      ...extra,
    },
    geometry: {
      type: 'Polygon',
      coordinates: [
        [
          [west, 0],
          [west + 1, 0],
          [west + 1, 1],
          [west, 1],
          [west, 0],
        ],
      ],
    },
  }
}
const regions = {
  type: 'FeatureCollection' as const,
  features: [
    square('A', 0),
    square('B', 1),
    square('C', 2),
  ],
}
const data = [
  { region: 'A', value: 10 },
  { region: 'b', value: 30 },
  { region: 'A', value: 5 },
]

function create(props = {}) {
  return mount(MGeoChart, {
    props: {
      geo: regions,
      data,
      dataKey: 'region',
      label: 'Visitors',
      disableAnimation: true,
      ...props,
    },
    ...withMuz(),
  })
}
const places = (wrapper: ReturnType<typeof create>) => wrapper.findAll('path[data-index]')

describe('geoShapes', () => {
  it('draws the world as wide as the box, and Equal Earth about twice as wide as high', () => {
    const map = geoShapes(world.features)
    expect(map.shapes).toHaveLength(world.features.length)
    expect(map.shapes.every(shape => shape.d.startsWith('M'))).toBe(true)
    const ratio = map.width / map.height
    expect(ratio).toBeGreaterThan(1.9)
    expect(ratio).toBeLessThan(2.4)
  })

  it('turns polygons that are wound the GeoJSON way, so a region is not the whole earth without it', () => {
    const map = geoShapes(regions.features)
    // Three squares in a row: about three times as wide as high, not a globe.
    expect(map.width / map.height).toBeGreaterThan(2.5)
    expect(map.width / map.height).toBeLessThan(3.5)
  })

  it('rounds places to a tenth, so the server and the browser agree', () => {
    const { shapes } = geoShapes(world.features)
    expect(shapes.some(shape => /\.\d{2}/.test(shape.d))).toBe(false)
  })

  it('has a box without features', () => {
    expect(geoShapes([]).viewBox).toBe('0 0 1000 500')
  })
})

describe('the world of @badelellc/ui/geo', () => {
  it('is keyed by alpha-2 and has alpha-3 and numeric codes', () => {
    const germany = world.features.find(feature => feature.id === 'DE')!
    expect(germany.properties).toMatchObject({
      name: 'Germany',
      iso_a2: 'DE',
      iso_a3: 'DEU',
      iso_n3: '276',
    })
    const ids = world.features.map(feature => feature.id)
    expect(new Set(ids).size).toBe(ids.length)
    // France and Norway, which Natural Earth's plain codes leave out, and small ones from 1:50m.
    expect(ids).toEqual(expect.arrayContaining(['FR', 'NO', 'SG', 'MT', 'BH', 'XK']))
    expect(ids).not.toContain('AQ')
    expect(antarctica.id).toBe('AQ')
  })
})

describe('geoAreas', () => {
  it('joins rows on the key without case, adds up the same place and ranks the places', () => {
    const areas = geoAreas(geoShapes(regions.features).shapes, data, {
      dataKey: 'region',
      value: 'value',
      featureKey: 'id',
      featureName: 'name',
    })
    expect(areas.map(area => [area.key, area.value])).toEqual([
      ['B', 30],
      ['A', 15],
      ['C', null],
    ])
    expect(areas[1]!.row).toBe(data[0])
    expect(areas[0]!.name).toBe('Region B')
  })

  it('joins on a property or a function', () => {
    const shapes = geoShapes(regions.features).shapes
    const byCode = geoAreas(shapes, [
      { id: 'c', value: 1 },
    ], {
      dataKey: 'id',
      value: 'value',
      featureKey: 'code',
      featureName: 'name',
    })
    expect(byCode[0]).toMatchObject({ key: 'c', value: 1 })
    const byFunction = geoAreas(shapes, [
      { id: 'xA', value: 2 },
    ], {
      dataKey: 'id',
      value: 'value',
      featureKey: feature => `x${feature.id}`,
      featureName: () => 'Named',
    })
    expect(byFunction[0]).toMatchObject({ key: 'xA', value: 2, name: 'Named' })
  })

  it('makes one place of features with the same key', () => {
    const shapes = geoShapes([
      square('A', 0),
      square('A', 2),
    ]).shapes
    const areas = geoAreas(shapes, [], {
      dataKey: 'id',
      value: 'value',
      featureKey: 'id',
      featureName: 'name',
    })
    expect(areas).toHaveLength(1)
    expect(areas[0]!.d.match(/M/g)).toHaveLength(2)
  })
})

describe('geoScale', () => {
  it('goes from 0 to the largest', () => {
    const scale = geoScale([10, 20, 40])
    expect(scale.heat(0)).toBe(0)
    expect(scale.heat(10)).toBe(0.25)
    expect(scale.heat(40)).toBe(1)
    expect(scale.breaks).toEqual([])
  })

  it('makes steps with their breaks', () => {
    const scale = geoScale([0, 100], { steps: 4 })
    expect(scale.heat(10)).toBe(0.25)
    expect(scale.heat(30)).toBe(0.5)
    expect(scale.breaks).toEqual([25, 50, 75])
  })

  it('lifts a long tail with log', () => {
    const linear = geoScale([10, 10_000])
    const log = geoScale([10, 10_000], { scale: 'log' })
    expect(log.heat(10)).toBeGreaterThan(linear.heat(10) * 10)
    expect(log.heat(10_000)).toBe(1)
  })

  it('puts as many places in each step with quantile', () => {
    const scale = geoScale([1, 2, 3, 4, 100, 1000], { scale: 'quantile', steps: 3 })
    expect(scale.breaks).toEqual([3, 100])
    expect(scale.heat(1)).toBe(0.3333)
    expect(scale.heat(4)).toBe(0.6667)
    expect(scale.heat(1000)).toBe(1)
  })
})

describe('mGeoChart', () => {
  it('draws a path for each place, coloured by its value, and grey without one', () => {
    const wrapper = create()
    const paths = places(wrapper)
    expect(paths).toHaveLength(3)
    expect(paths[0]!.attributes('style')).toContain('--mz-heat: 1')
    expect(paths[1]!.attributes('style')).toContain('--mz-heat: 0.56')
    expect(paths[2]!.attributes('data-heat')).toBeUndefined()
    expect(wrapper.text()).toContain('No data')
  })

  it('is a slider that walks the places from the largest', async () => {
    const wrapper = create()
    const plot = wrapper.find('[role=slider]')
    expect(plot.attributes('aria-valuetext')).toBe('Region B: 30')
    await plot.trigger('keydown', { key: 'ArrowRight' })
    expect(wrapper.emitted('update:active')![0]).toEqual(['A'])
    await plot.trigger('keydown', { key: 'Enter' })
    expect(wrapper.emitted('select')![0]![0]).toMatchObject({ key: 'A', value: 15, name: 'Region A' })
  })

  it('outlines the place that is active or selected', async () => {
    const wrapper = create({
      active: 'b',
      selected: ['C'],
    })
    // Each with a ring in the card's colour below, so it is seen on the darkest place too.
    const marks = wrapper.findAll('path:not([data-index])')
    expect(marks).toHaveLength(4)
    expect(marks.map(mark => mark.attributes('d'))).toEqual([
      places(wrapper)[2]!.attributes('d'),
      places(wrapper)[2]!.attributes('d'),
      places(wrapper)[0]!.attributes('d'),
      places(wrapper)[0]!.attributes('d'),
    ])
  })

  it('shows a gradient legend, or steps with their breaks', () => {
    expect(create().find('span.w-32').exists()).toBe(true)
    const stepped = create({ steps: 3, max: 30 })
    expect(stepped.find('span.w-32').exists()).toBe(false)
    expect(stepped.text()).toContain('10')
    expect(stepped.text()).toContain('20')
  })

  it('says so without values, and draws the places', () => {
    const wrapper = create({ data: [] })
    expect(places(wrapper)).toHaveLength(3)
    expect(wrapper.text()).toContain('No data')
    expect(wrapper.find('[role=img]').exists()).toBe(false)
  })

  it('renders the same on the server as in the browser', async () => {
    const render = () => h(MGeoChart, {
      geo: world,
      data: [
        { id: 'DE', value: 3 },
        { id: 'US', value: 10 },
      ],
      label: 'Visitors',
    })
    const app = createSSRApp({ render })
    app.use(createMuz())
    const html = await renderToString(app)
    expect(html).toContain('data-index="0"')
    expect(html.match(/<path/g)!.length).toBeGreaterThan(200)
    const again = createSSRApp({ render })
    again.use(createMuz())
    expect(await renderToString(again)).toBe(html)
  })

  it('points together with a bar list through the same key', async () => {
    const active = ref<string | number | null>(null)
    const wrapper = mount({
      setup: () => () => [
        h(MGeoChart, {
          'geo': regions,
          data,
          'dataKey': 'region',
          'active': active.value,
          'onUpdate:active': (key: any) => active.value = key,
        }),
        h(MBarList, {
          'items': [
            { key: 'B', label: 'Region B', value: 30 },
            { key: 'A', label: 'Region A', value: 15 },
          ],
          'active': active.value,
          'onUpdate:active': (key: any) => active.value = key,
        }),
      ],
    }, withMuz())
    const rows = wrapper.findAll('li > div')
    await rows[1]!.trigger('pointerenter')
    expect(active.value).toBe('A')
    await nextTick()
    expect(wrapper.findAll('path:not([data-index])')).toHaveLength(2)
    expect(rows[1]!.attributes('data-active')).toBe('')
    await rows[1]!.trigger('pointerleave')
    expect(active.value).toBe(null)
    active.value = 'B'
    await nextTick()
    expect(rows[0]!.attributes('data-active')).toBe('')
  })
})
