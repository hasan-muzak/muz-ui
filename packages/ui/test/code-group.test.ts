import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, nextTick } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz, MFileIcon } from '../src/runtime'
import { fileLogo, languageOf, MCodeGroup } from '../src/runtime/code'
import { fabTheme } from '../src/runtime/themes/fab'

enableAutoUnmount(afterEach)

function withMuz(options = {}) {
  return {
    global: {
      plugins: [
        createMuz({ syncRoot: false, ...options }),
      ],
    },
    attachTo: document.body,
  }
}

const files = [
  { name: 'main.ts', code: 'const user = 1' },
  { name: 'src/user.schema.ts', code: 'export type User = {}' },
  { name: 'Cargo.toml', code: '[package]' },
]

describe('file logos', () => {
  it('knows a file by its whole name, a prefix or its longest extension', () => {
    expect(fileLogo('main.ts')).toBe(fileLogo('x.ts'))
    expect(fileLogo('src/Main.TS')).toBe(fileLogo('main.ts'))
    expect(fileLogo('types.d.ts')).not.toBe(fileLogo('main.ts'))
    expect(fileLogo('types.d.ts')).toBeDefined()
    expect(fileLogo('Cargo.toml')).toBe(fileLogo('lib.rs'))
    expect(fileLogo('Dockerfile')).toBeDefined()
    expect(fileLogo('vite.config.mts')).not.toBe(fileLogo('x.mts'))
    expect(fileLogo('package.json')).not.toBe(fileLogo('x.json'))
    expect(fileLogo('notes.klingon')).toBeUndefined()
    expect(fileLogo('README')).toBeUndefined()
  })

  it('gives the ids in a drawing its own name', () => {
    const body = fileLogo('main.kt')!.body
    expect(body).toContain('id="mz-logo-kotlin-')
    expect(body).not.toMatch(/url\(#(?!mz-logo-)/)
  })

  it('says the grammar of a file', () => {
    expect(languageOf('main.ts')).toBe('ts')
    expect(languageOf('lib.rs')).toBe('rust')
    expect(languageOf('ci.yml')).toBe('yaml')
    expect(languageOf('Dockerfile')).toBe('docker')
    expect(languageOf('LICENSE')).toBe('text')
  })
})

describe('mCodeGroup', () => {
  afterEach(() => localStorage.clear())

  it('shows a tab per file with its logo, and the first file', () => {
    const wrapper = mount(MCodeGroup, {
      props: { files },
      ...withMuz(),
    })
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs.map(tab => tab.text())).toEqual(files.map(file => file.name))
    expect(tabs[0]!.attributes('aria-selected')).toBe('true')
    expect(tabs[0]!.find('svg').attributes('viewBox')).toBe('0 0 16 16')
    expect(wrapper.findAll('[role="tabpanel"]')).toHaveLength(1)
    expect(wrapper.find('pre').text()).toBe('const user = 1')
    // The grammar comes from the name.
    expect(wrapper.find('pre').html()).toContain('--shiki-dark:')
  })

  it('changes the file with a click and through v-model', async () => {
    const wrapper = mount(MCodeGroup, {
      props: {
        'files': files,
        'onUpdate:modelValue': (value: string | undefined) => wrapper.setProps({ modelValue: value }),
      },
      ...withMuz(),
    })
    await wrapper.findAll('[role="tab"]')[1]!.trigger('mousedown', { button: 0 })
    expect(wrapper.props('modelValue')).toBe('src/user.schema.ts')
    expect(wrapper.find('pre').text()).toBe('export type User = {}')
    await wrapper.setProps({ modelValue: 'Cargo.toml' })
    expect(wrapper.find('pre').text()).toBe('[package]')
    expect(wrapper.find('button[aria-label="Copy code"]').exists()).toBe(true)
  })

  it('takes a label, an icon, no logos and no copy button', () => {
    const wrapper = mount(MCodeGroup, {
      props: {
        files: [
          {
            name: 'install.sh',
            label: 'pnpm',
            code: 'pnpm add x',
            icon: 'terminal',
          },
          { name: 'x.klingon', code: '' },
        ],
        copyable: false,
      },
      ...withMuz(),
    })
    const tabs = wrapper.findAll('[role="tab"]')
    expect(tabs[0]!.text()).toContain('pnpm')
    expect(tabs[0]!.attributes('title')).toBe('install.sh')
    expect(tabs[0]!.text()).toContain('terminal')
    // A kind without a logo gets the plain file symbol.
    expect(tabs[1]!.text()).toContain('draft')
    expect(wrapper.find('button[aria-label="Copy code"]').exists()).toBe(false)
    const bare = mount(MCodeGroup, {
      props: { files, logos: false },
      ...withMuz(),
    })
    expect(bare.find('[role="tab"] svg').exists()).toBe(false)
    expect(bare.find('[role="tab"]').text()).toBe('main.ts')
  })

  it('keeps groups with the same sync key on the same tab, and remembers it', async () => {
    const managers = [
      { name: 'npm.sh', label: 'npm', code: 'npm i' },
      { name: 'pnpm.sh', label: 'pnpm', code: 'pnpm add' },
    ]
    const other = [
      { name: 'a.sh', label: 'npm', code: 'npm run' },
      { name: 'b.sh', label: 'pnpm', code: 'pnpm run' },
    ]
    const first = mount(MCodeGroup, {
      props: { files: managers, syncKey: 'pm' },
      ...withMuz(),
    })
    const second = mount(MCodeGroup, {
      props: { files: other, syncKey: 'pm' },
      ...withMuz(),
    })
    const alone = mount(MCodeGroup, {
      props: { files: other },
      ...withMuz(),
    })
    await first.findAll('[role="tab"]')[1]!.trigger('mousedown', { button: 0 })
    await nextTick()
    expect(second.find('pre').text()).toBe('pnpm run')
    expect(alone.find('pre').text()).toBe('npm run')
    expect(localStorage.getItem('mz-code-group:pm')).toBe('pnpm')
    const later = mount(MCodeGroup, {
      props: { files: other, syncKey: 'pm' },
      ...withMuz(),
    })
    await nextTick()
    expect(later.find('pre').text()).toBe('pnpm run')
  })

  it('reaches every part through ui', () => {
    const wrapper = mount(MCodeGroup, {
      props: {
        files: [
          ...files,
          { name: 'x.klingon', code: '' },
        ],
        ui: {
          root: 'z-root',
          header: 'z-header',
          list: 'z-list',
          tab: 'z-tab',
          tabIcon: 'z-icon',
          tabLogo: 'z-logo',
          tabSymbol: 'z-symbol',
          tabLabel: 'z-label',
          body: 'z-body',
          copy: 'z-copy',
          copyButton: 'z-button',
        },
      },
      ...withMuz(),
    })
    const count = (name: string): number => wrapper.element.querySelectorAll(`.${name}`).length + (wrapper.element.classList.contains(name)
      ? 1
      : 0)
    expect(count('z-root')).toBe(1)
    expect(count('z-header')).toBe(1)
    expect(count('z-list')).toBe(1)
    expect(count('z-tab')).toBe(4)
    expect(count('z-icon')).toBe(4)
    expect(count('z-logo')).toBe(3)
    expect(count('z-symbol')).toBe(1)
    expect(count('z-label')).toBe(4)
    expect(count('z-body')).toBe(1)
    expect(count('z-copy')).toBe(1)
    expect(count('z-button')).toBe(1)
  })

  it('takes the Fab look', () => {
    const wrapper = mount(MCodeGroup, {
      props: { files },
      ...withMuz({
        theme: 'fab',
        addons: [fabTheme],
      }),
    })
    expect(wrapper.classes()).toContain('rounded-xl')
    expect(wrapper.find('[role="tab"]').classes()).toContain('rounded-md')
  })

  it('renders identical markup on the server and hydrates cleanly', async () => {
    const App = {
      render: () => h(MCodeGroup, { files, syncKey: 'files' }),
    }
    const server = createSSRApp(App)
    server.use(createMuz())
    const container = document.createElement('div')
    container.innerHTML = await renderToString(server)
    expect(container.innerHTML).toContain('--shiki-dark:')
    document.body.appendChild(container)
    const warnings: unknown[][] = []
    const client = createSSRApp(App)
    client.config.warnHandler = (...args) => {
      warnings.push(args)
    }
    client.use(createMuz())
    client.mount(container)
    await nextTick()
    expect(warnings).toEqual([])
    client.unmount()
    container.remove()
  })
})

describe('mFileIcon with logos', () => {
  it('shows the logo in place of the sheet, and the sheet without one', () => {
    const logo = mount(MFileIcon, {
      props: {
        name: 'main.ts',
        logos: fileLogo,
        ui: { logo: 'z-logo' },
      },
      ...withMuz(),
    })
    expect(logo.find('.z-logo').exists()).toBe(true)
    expect(logo.text()).toBe('')
    const sheet = mount(MFileIcon, {
      props: { name: 'notes.klingon', logos: fileLogo },
      ...withMuz(),
    })
    expect(sheet.text()).toBe('KLIN')
    // `format` says what to write, so it keeps the sheet.
    expect(mount(MFileIcon, {
      props: { name: 'main.ts', format: 'TS', logos: fileLogo },
      ...withMuz(),
    }).text()).toBe('TS')
  })
})
