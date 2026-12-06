import type { LogEntry } from '../src/runtime'
import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MLogViewer, MProvider } from '../src/runtime'
import { formatLogTime, jsonParts, logMillis, logSearch, logSeverity, severityRank, zoneLabel } from '../src/runtime/utils/log'
import { withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

// The test DOM lays nothing out: the list gets a size, so that the virtualizer draws lines.
beforeEach(() => {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    const height = this.getAttribute('role') === 'feed'
      ? 400
      : 28
    return {
      x: 0,
      y: 0,
      top: 0,
      left: 0,
      width: 800,
      height,
      right: 800,
      bottom: height,
      toJSON: () => ({}),
    } as DOMRect
  })
  vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (this: HTMLElement) {
    return this.getAttribute('role') === 'feed'
      ? 400
      : 28
  })
  vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(800)
  vi.spyOn(HTMLElement.prototype, 'clientHeight', 'get').mockImplementation(function (this: HTMLElement) {
    return this.getAttribute('role') === 'feed'
      ? 400
      : 0
  })
  vi.spyOn(HTMLElement.prototype, 'clientWidth', 'get').mockReturnValue(800)
})
afterEach(() => vi.restoreAllMocks())

const START = Date.parse('2026-12-05T13:00:00Z')
const LEVELS = [
  'debug',
  'info',
  'warn',
  'error',
  'critical',
]
function logs(count: number, from = 1): LogEntry[] {
  return Array.from({ length: count }, (_, index) => ({
    id: from + index,
    time: START + (from + index) * 1000,
    severity: LEVELS[(from + index) % LEVELS.length],
    source: index % 2
      ? 'api'
      : 'worker',
    message: `Line ${from + index}`,
    payload: { n: from + index, ok: true },
  }))
}

/** Lets Vue render and the frame after mounting run. */
async function settle(): Promise<void> {
  await flushPromises()
  await new Promise(resolve => setTimeout(resolve, 30))
  await flushPromises()
}

async function serverHtml(props: Record<string, unknown>): Promise<string> {
  const app = createSSRApp({
    render: () => h(MLogViewer, props),
  })
  app.use(createMuz())
  return renderToString(app)
}

describe('log utilities', () => {
  it('reads the levels of other loggers', () => {
    expect(logSeverity('WARN')).toBe('warning')
    expect(logSeverity('fatal')).toBe('critical')
    expect(logSeverity('trace')).toBe('debug')
    expect(logSeverity('nonsense')).toBe('default')
    expect(logSeverity(undefined)).toBe('default')
    expect(severityRank('error')).toBeGreaterThan(severityRank('warning'))
  })

  it('reads text without a zone as UTC, and writes a timestamp in a zone', () => {
    expect(logMillis('2026-12-05T13:00:00')).toBe(START)
    expect(logMillis('2026-12-05T14:00:00+01:00')).toBe(START)
    expect(logMillis(new Date(START))).toBe(START)
    expect(formatLogTime(START + 7)).toBe('2026-12-05 13:00:00.007')
    expect(formatLogTime(START, 'Europe/Istanbul')).toBe('2026-12-05 16:00:00.000')
    expect(formatLogTime(START, 'Not/AZone')).toBe('2026-12-05 13:00:00.000')
    expect(formatLogTime(Number.NaN)).toBe('-')
    expect(zoneLabel('UTC', START)).toBe('UTC')
    expect(zoneLabel('Europe/Istanbul', START)).toBe('GMT+3')
  })

  it('cuts JSON into parts to colour, which give the text back', () => {
    const value = {
      a: 'x',
      b: 2,
      c: [true, null],
    }
    const parts = jsonParts(value)
    expect(parts.map(part => part.text).join('')).toBe(JSON.stringify(value, null, 2))
    expect(parts.filter(part => part.kind === 'key').map(part => part.text)).toEqual(['"a"', '"b"', '"c"'])
    expect(parts.find(part => part.kind === 'number')?.text).toBe('2')
    expect(parts.filter(part => part.kind === 'literal').map(part => part.text)).toEqual(['true', 'null'])
    expect(jsonParts('plain')).toEqual([
      { kind: 'plain', text: 'plain' },
    ])
  })

  it('searches the message, the source and the rest', () => {
    const entry = {
      message: 'Payment declined',
      source: 'billing',
      payload: { invoice: 'INV-1042' },
    }
    expect(logSearch('declined')(entry)).toBe(true)
    expect(logSearch('billing inv-1042')(entry)).toBe(true)
    expect(logSearch('accepted')(entry)).toBe(false)
    expect(logSearch('  ')(entry)).toBe(true)
  })
})

describe('mLogViewer on the server', () => {
  it('renders the newest lines in the markup, at the bottom', async () => {
    const html = await serverHtml({
      entries: logs(200),
    })
    expect(html).toContain('role="feed"')
    expect((html.match(/<article/g) ?? []).length).toBe(50)
    expect(html).toContain('Line 200')
    expect(html).not.toContain('Line 150<')
    expect(html).toContain('flex-col-reverse')
    expect(html).toContain('2026-12-05 </span>13:03:20.000')
  })

  it('renders the oldest lines with `start="oldest"`', async () => {
    const html = await serverHtml({
      entries: logs(200),
      start: 'oldest',
    })
    expect(html).toContain('Line 1<')
    expect(html).not.toContain('Line 51<')
    expect(html).not.toContain('flex-col-reverse')
  })

  it('writes UTC for the visitor\'s zone, which it does not know', async () => {
    const html = await serverHtml({
      entries: logs(3),
      timeZone: 'local',
    })
    expect(html).toContain('Timestamp (UTC)')
  })

  it('has an icon and a name for each level', async () => {
    const html = await serverHtml({
      entries: logs(5),
    })
    expect(html).toContain('data-severity="warning"')
    expect(html).toContain('aria-label="Warning"')
    expect(html).toContain('bug_report')
  })

  it('is the same in the first render in the browser', async () => {
    const App = {
      render: () => h(MProvider, null, () => h(MLogViewer, {
        entries: logs(120),
        searchable: true,
        live: false,
      })),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    const warnings: unknown[] = []
    const errors = vi.spyOn(console, 'error').mockImplementation((...args) => {
      warnings.push(args)
    })
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz({ syncRoot: false }))
    client.mount(container)
    await nextTick()
    expect(warnings).toEqual([])
    errors.mockRestore()
    client.unmount()
  })
})

describe('mLogViewer', () => {
  it('leaves out levels below `minSeverity` and what the search does not find', async () => {
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(20),
        minSeverity: 'error',
      },
    })
    // Error and critical: two of every five.
    expect(wrapper.text()).toContain('8 entries')
    await wrapper.setProps({ minSeverity: 'default', search: 'api' })
    // Every other one.
    expect(wrapper.text()).toContain('10 entries')
  })

  it('leaves searching and filtering to the server with `server`', async () => {
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(20),
        minSeverity: 'error',
        search: 'nothing',
        server: true,
        total: 900,
      },
    })
    expect(wrapper.text()).toContain('900 entries')
  })

  it('expands a line with its chevron, and shows its fields or all of it as JSON', async () => {
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(3),
        start: 'oldest',
      },
    })
    await settle()
    const chevron = wrapper.find('article button[aria-expanded]')
    expect(chevron.exists()).toBe(true)
    await chevron.trigger('click')
    expect(wrapper.emitted('update:expanded')?.[0]).toEqual([
      [1],
    ])
    await wrapper.setProps({
      expanded: [1],
    })
    // Fields first: what the line does not say, the payload's own at the top.
    const keys = wrapper.findAll('[data-mz-detail] dt').map(dt => dt.text())
    expect(keys).toContain('ok')
    expect(keys).not.toContain('message')
    expect(keys).not.toContain('payload.ok')
    const json = wrapper.findAll('[data-mz-detail] button[aria-pressed]').find(b => b.text() === 'JSON')!
    await json.trigger('click')
    expect(wrapper.emitted('update:detailView')?.[0]).toEqual(['json'])
    await wrapper.setProps({ detailView: 'json' })
    expect(wrapper.find('article[data-expanded]').text()).toContain('"payload"')
    expect(wrapper.find('[data-mz-detail] pre').text()).toContain('"ok": true')
  })

  it('gives the click to `@row-click` when there is a listener', async () => {
    const onRowClick = vi.fn()
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(3),
        start: 'oldest',
        onRowClick,
      },
    })
    await settle()
    await wrapper.find('article').trigger('click')
    expect(onRowClick).toHaveBeenCalledOnce()
    expect(onRowClick.mock.calls[0]![0].id).toBe(1)
    expect(wrapper.emitted('update:expanded')).toBeUndefined()
  })

  it('asks for older entries near the top, waits for the promise, and offers to try again', async () => {
    let fail!: (error: Error) => void
    const onLoadOlder = vi.fn(() => new Promise<void>((_, reject) => {
      fail = reject
    }))
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(5),
        hasOlder: true,
        onLoadOlder,
      },
    })
    await settle()
    expect(onLoadOlder).toHaveBeenCalledOnce()
    expect(wrapper.find('[role=feed]').attributes('aria-busy')).toBe('true')
    expect(wrapper.text()).toContain('Loading older entries')
    // Not again while it is on its way.
    await wrapper.find('[role=feed]').trigger('scroll')
    expect(onLoadOlder).toHaveBeenCalledOnce()
    fail(new Error('timeout'))
    await settle()
    expect(wrapper.text()).toContain('Could not load entries')
    await wrapper.findAll('button').find(button => button.text() === 'Try again')!.trigger('click')
    expect(onLoadOlder).toHaveBeenCalledTimes(2)
  })

  it('asks once a listener without a promise, until the entries at that end change', async () => {
    const onLoadOlder = vi.fn()
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(5, 10),
        hasOlder: true,
        onLoadOlder,
      },
    })
    await settle()
    await wrapper.find('[role=feed]').trigger('scroll')
    expect(onLoadOlder).toHaveBeenCalledOnce()
    await wrapper.setProps({
      entries: [
        ...logs(5, 5),
        ...logs(5, 10),
      ],
    })
    await settle()
    expect(onLoadOlder).toHaveBeenCalledTimes(2)
  })

  it('says where the list ends when there are no older entries', async () => {
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(3),
      },
    })
    expect(wrapper.text()).toContain('No older entries')
  })

  it('shows skeletons while loading, an empty state, and an error', async () => {
    const loading = mount(MLogViewer, {
      ...withMuz(),
      props: { loading: true },
    })
    expect(loading.findAll('[aria-busy="true"] > div').length).toBe(8)
    const empty = mount(MLogViewer, {
      ...withMuz(),
      props: { entries: [], emptyText: 'Nothing here' },
    })
    expect(empty.text()).toContain('Nothing here')
    expect(empty.find('[role=feed]').exists()).toBe(false)
    const error = mount(MLogViewer, {
      ...withMuz(),
      props: { error: 'Service down' },
    })
    expect(error.text()).toContain('Service down')
  })

  it('hides columns from Configure\'s model', async () => {
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(2),
        start: 'oldest',
        hiddenColumns: ['time', 'source'],
        columns: [
          { key: 'n', label: 'N', field: 'payload.n' },
        ],
      },
    })
    await settle()
    expect(wrapper.find('article time').exists()).toBe(false)
    expect(wrapper.find('article').text()).not.toContain('worker')
    expect(wrapper.find('article').text()).toContain('1')
    expect(wrapper.text()).toContain('N')
  })

  it('leaves full screen with Escape', async () => {
    const wrapper = mount(MLogViewer, {
      ...withMuz(),
      props: {
        entries: logs(2),
        fullscreen: true,
      },
    })
    expect(wrapper.attributes('data-fullscreen')).toBe('true')
    await wrapper.trigger('keydown', { key: 'Escape' })
    expect(wrapper.emitted('update:fullscreen')?.[0]).toEqual([false])
  })
})
