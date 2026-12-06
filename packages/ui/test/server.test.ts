// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { COMPONENTS } from '../src/build/manifest'
import * as runtime from '../src/runtime'

/** The other tests have a DOM even when they render on the "server". Here there is none, as in production. */
const PROPS: Record<string, object> = {
  Filters: {
    filters: [
      {
        key: 's',
        label: 'S',
        type: 'select',
        options: ['a'],
        pinned: true,
      },
    ],
    modelValue: { s: 'a' },
  },
  Highlight: { text: 'x' },
  Icon: { name: 'home' },
  LogViewer: {
    entries: [
      {
        id: 1,
        time: 0,
        severity: 'warn',
        message: 'x',
        payload: { a: 1 },
      },
    ],
    expanded: [1],
  },
  AccordionItem: { value: 'a' },
  FeatureGrid: {
    items: [
      { title: 'x' },
    ],
  },
  LogoCloud: {
    items: [
      { name: 'x' },
    ],
  },
  Stats: {
    items: [
      { value: 1, label: 'x' },
    ],
  },
  Testimonials: {
    items: [
      { quote: 'x', name: 'y' },
    ],
  },
  Tab: { value: 'a' },
  TabPanel: { value: 'a' },
}
const PARENTS: Record<string, any> = {
  AccordionItem: runtime.MAccordion,
  ListGroup: runtime.MList,
  ListItem: runtime.MList,
  Tab: runtime.MTabs,
  TabPanel: runtime.MTabs,
}

describe('without a browser', () => {
  it('has no DOM', () => {
    expect(typeof document).toBe('undefined')
  })

  for (const name of COMPONENTS) {
    it(`renders M${name}`, async () => {
      const component = (runtime as Record<string, any>)[`M${name}`]
      const own = h(component, {
        options: [
          { value: 'a', label: 'A' },
        ],
        ...PROPS[name],
      }, {
        default: () => h('span', 'x'),
      })
      const app = createSSRApp({
        render: () => PARENTS[name]
          ? h(PARENTS[name], null, () => own)
          : own,
      })
      app.use(runtime.createMuz())
      app.config.warnHandler = () => {}
      expect(await renderToString(app)).toBeTruthy()
    })
  }

  it('sends the text of a field', async () => {
    const app = createSSRApp({
      render: () => [
        h(runtime.MTextField, { modelValue: 'one' }),
        h(runtime.MTextarea, { modelValue: 'two' }),
      ],
    })
    app.use(runtime.createMuz())
    const html = await renderToString(app)
    expect(html).toContain('value="one"')
    expect(html).toContain('two</textarea>')
  })
})
