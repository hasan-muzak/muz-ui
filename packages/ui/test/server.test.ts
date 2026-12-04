// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { COMPONENTS } from '../src/build/manifest'
import * as runtime from '../src/runtime'

/** The other tests have a DOM even when they render on the "server". Here there is none, as in production. */
const PROPS: Record<string, object> = {
  Icon: { name: 'home' },
  AccordionItem: { value: 'a' },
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
        render: () => name === 'AccordionItem'
          ? h(runtime.MAccordion, null, () => own)
          : own,
      })
      app.use(runtime.createMuz())
      app.config.warnHandler = () => {}
      expect(await renderToString(app)).toBeTruthy()
    })
  }
})
