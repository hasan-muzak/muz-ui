import type { Component } from 'vue'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz } from '../src/runtime'

/** What the server sends for a component, without mounting it. */
export async function ssr(component: Component, props: Record<string, unknown>, slots: Record<string, () => unknown> = {}, options = {}): Promise<string> {
  const app = createSSRApp({
    render: () => h(component, props, slots),
  })
  app.use(createMuz({ syncRoot: false, ...options }))
  return renderToString(app)
}
