// @vitest-environment node
import { build } from 'vite'
import { expect, it } from 'vitest'
import { keepLightDark } from '../src/build/light-dark'

it('keeps light-dark() in production CSS, so nested schemes work', async () => {
  const result = await build({
    configFile: false,
    logLevel: 'silent',
    build: {
      write: false,
      rolldownOptions: { input: 'virtual:entry.css' },
    },
    plugins: [
      keepLightDark(),
      {
        name: 'entry',
        resolveId: id => id === 'virtual:entry.css'
          ? id
          : undefined,
        load: id => id === 'virtual:entry.css'
          ? ':root { --a: light-dark(red, blue) }'
          : undefined,
      },
    ],
  })
  const { output } = [result].flat()[0] as { output: { fileName: string, source?: string | Uint8Array }[] }
  const css = String(output.find(file => file.fileName.endsWith('.css'))!.source)
  expect(css).toContain('light-dark(')
  expect(css).not.toContain('lightningcss')
})
