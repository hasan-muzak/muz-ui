import type { EditorView } from '@codemirror/view'
import { forceLinting } from '@codemirror/lint'
import { runScopeHandlers } from '@codemirror/view'
import { enableAutoUnmount, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'
import { createSSRApp, h, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMuz } from '../src/runtime'
import { MJsonEditor, parseJson } from '../src/runtime/editor'
import { settle, withMuz } from './overlay-utils'

enableAutoUnmount(afterEach)

function editor(props: Record<string, unknown> = {}, options = {}) {
  const model = ref<string>((props.modelValue as string | undefined) ?? '')
  const changes: unknown[] = []
  const wrapper = mount(() => h(MJsonEditor, {
    'label': 'Payload',
    ...props,
    'modelValue': model.value,
    'onUpdate:modelValue': (value: string | null) => {
      model.value = value ?? ''
    },
    'onChange': (value: unknown) => changes.push(value),
  } as Record<string, unknown>), withMuz(options))
  const exposed = () => wrapper.findComponent(MJsonEditor).vm as unknown as {
    view: EditorView
    format: () => boolean
    minify: () => boolean
  }
  return {
    wrapper,
    model,
    changes,
    exposed,
    view: () => exposed().view,
  }
}

/** A key as the editor gets it, through its keymaps. */
function key(view: EditorView, name: string, modifiers: Partial<KeyboardEventInit> = {}): boolean {
  return runScopeHandlers(view, new KeyboardEvent('keydown', { key: name, ...modifiers }), 'editor')
}
function type(view: EditorView, text: string): void {
  // As input does: the closing brackets come from the input handler, so dispatch through it.
  const { from, to } = view.state.selection.main
  const handled = view.state.facet((view.constructor as typeof import('@codemirror/view').EditorView).inputHandler)
    .some(handler => handler(view, from, to, text, () => view.state.update({
      changes: { from, to, insert: text },
      selection: { anchor: from + text.length },
      userEvent: 'input.type',
    })))
  if (!handled) {
    view.dispatch({
      changes: { from, to, insert: text },
      selection: { anchor: from + text.length },
      userEvent: 'input.type',
    })
  }
}

describe('mJsonEditor', () => {
  it('starts CodeMirror in the browser and writes what is typed to the model', async () => {
    const { wrapper, model, changes, view } = editor({ modelValue: '{"a": 1}' })
    await settle()
    expect(wrapper.find('.cm-editor').exists()).toBe(true)
    expect(wrapper.find('pre').exists()).toBe(false)
    view().dispatch({
      changes: { from: 7, insert: '2' },
      userEvent: 'input.type',
    })
    expect(model.value).toBe('{"a": 12}')
    expect(changes).toEqual([
      { a: 12 },
    ])
  })

  it('takes a new model without losing the place, and not back as a change', async () => {
    const { model, changes, view, wrapper } = editor({ modelValue: '[1, 2]' })
    await settle()
    view().dispatch({
      selection: { anchor: 3 },
    })
    model.value = '[1, 2, 3]'
    await settle()
    expect(view().state.doc.toString()).toBe('[1, 2, 3]')
    expect(view().state.selection.main.head).toBe(3)
    expect(changes).toEqual([])
    expect(wrapper.text()).toContain('Ln 1, Col 4')
  })

  it('splits brackets on Enter, indents with Tab, and closes brackets and quotes', async () => {
    const { model, view } = editor({ modelValue: '' })
    await settle()
    type(view(), '{')
    expect(model.value).toBe('{}')
    expect(key(view(), 'Enter')).toBe(true)
    expect(model.value).toBe('{\n  \n}')
    type(view(), '"')
    expect(model.value).toBe('{\n  ""\n}')
    view().dispatch({
      selection: { anchor: 0 },
    })
    expect(key(view(), 'Tab')).toBe(true)
    expect(model.value.startsWith('  {')).toBe(true)
    expect(key(view(), 'Tab', { shiftKey: true })).toBe(true)
    expect(model.value.startsWith('{')).toBe(true)
  })

  it('indents with tabs or four spaces when asked', async () => {
    const { model, view } = editor({ modelValue: '', indent: '\t' })
    await settle()
    type(view(), '[')
    key(view(), 'Enter')
    expect(model.value).toBe('[\n\t\n]')
  })

  it('marks text that does not parse: lint, state, message and place', async () => {
    const errors: unknown[] = []
    const { wrapper, view } = editor({
      modelValue: '{\n  "a": 1,\n}',
      onParseError: (error: unknown) => errors.push(error),
    })
    await settle()
    forceLinting(view())
    await settle()
    const root = wrapper.find('[data-invalid]')
    expect(root.exists()).toBe(true)
    expect(wrapper.text()).toContain('Expected double-quoted property name')
    expect(wrapper.text()).toContain('line 3, column 1')
    expect(wrapper.find('.cm-lintRange-error').exists()).toBe(true)
    expect(view().contentDOM.getAttribute('aria-invalid')).toBe('true')
    expect(view().contentDOM.getAttribute('aria-describedby')).toBe(wrapper.find('[id$="-error"]').attributes('id'))
    view().dispatch({
      changes: { from: 10, to: 11 },
    })
    await settle()
    expect(wrapper.find('[data-invalid]').exists()).toBe(false)
    expect(errors.at(-1)).toBeUndefined()
  })

  it('finds the place when the engine does not say it', () => {
    const result = parseJson('{\n  "a": tru\n}', () => 10)
    expect(result.ok).toBe(false)
    expect(result.ok === false && result.error).toMatchObject({ line: 2, column: 9 })
  })

  it('formats and minifies, from the toolbar, the methods and Shift+Alt+F, and Undo takes it back', async () => {
    const { wrapper, model, view, exposed } = editor({ modelValue: '{"a":[1,2],"b":null}' })
    await settle()
    await wrapper.findAll('button').find(button => button.text().endsWith('Format'))!.trigger('click')
    expect(model.value).toBe('{\n  "a": [\n    1,\n    2\n  ],\n  "b": null\n}')
    expect(exposed().minify()).toBe(true)
    expect(model.value).toBe('{"a":[1,2],"b":null}')
    expect(key(view(), 'f', { shiftKey: true, altKey: true })).toBe(true)
    expect(model.value.split('\n')).toHaveLength(7)
    expect(key(view(), 'z', { ctrlKey: true })).toBe(true)
    expect(model.value).toBe('{"a":[1,2],"b":null}')
  })

  it('does not format text that does not parse, and disables its buttons', async () => {
    const { wrapper, model, exposed } = editor({ modelValue: '{"a":' })
    await settle()
    expect(exposed().format()).toBe(false)
    expect(model.value).toBe('{"a":')
    expect(wrapper.findAll('button').find(button => button.text().endsWith('Format'))!.attributes('disabled')).toBeDefined()
  })

  it('formats on blur when asked', async () => {
    const { model, view } = editor({ modelValue: '[1,2]', formatOnBlur: true, indent: 4 })
    await settle()
    view().focus()
    await settle()
    expect(view().hasFocus).toBe(true)
    view().contentDOM.blur()
    await settle()
    expect(model.value).toBe('[\n    1,\n    2\n]')
  })

  it('can be read and copied, not changed, when readonly', async () => {
    const { wrapper, model, view, exposed } = editor({ modelValue: '{"a":1}', readonly: true })
    await settle()
    expect(view().state.readOnly).toBe(true)
    expect(exposed().format()).toBe(false)
    expect(model.value).toBe('{"a":1}')
    expect(wrapper.findAll('button').some(button => button.text().endsWith('Format'))).toBe(false)
    expect(view().contentDOM.getAttribute('aria-readonly')).toBe('true')
    expect(view().contentDOM.getAttribute('contenteditable')).toBe('true')
  })

  it('cannot be focused or changed when disabled', async () => {
    const { wrapper, view } = editor({ modelValue: '{}', disabled: true, name: 'payload' })
    await settle()
    expect(view().contentDOM.getAttribute('contenteditable')).toBe('false')
    expect(wrapper.find('[data-disabled]').exists()).toBe(true)
    expect(wrapper.find('input[type=hidden]').attributes('disabled')).toBeDefined()
  })

  it('names the editable element by its label, or by aria-label', async () => {
    const labelled = editor({ modelValue: '' })
    await settle()
    const id = labelled.wrapper.find('label').attributes('id')
    expect(labelled.view().contentDOM.getAttribute('aria-labelledby')).toBe(id)
    labelled.wrapper.unmount()
    const named = editor({ 'modelValue': '', 'label': undefined, 'aria-label': 'Body' })
    await settle()
    expect(named.view().contentDOM.getAttribute('aria-label')).toBe('Body')
    expect(named.wrapper.find('[aria-label="Body"]').element).toBe(named.view().contentDOM)
  })

  it('sends the text with a form, and sizes from its props', async () => {
    const { wrapper } = editor({ modelValue: '{"a":1}', name: 'payload', height: 200 })
    await settle()
    expect(wrapper.find('input[type=hidden]').attributes('name')).toBe('payload')
    expect((wrapper.find('input[type=hidden]').element as HTMLInputElement).value).toBe('{"a":1}')
    const frame = wrapper.find('[style*="--mz-editor-height"]')
    expect(frame.attributes('style')).toContain('12.5rem')
    expect(frame.attributes('style')).not.toContain('--mz-editor-max')
  })

  it('turns off line numbers, folding and the toolbar, and wraps', async () => {
    const { wrapper } = editor({
      modelValue: '{}',
      lineNumbers: false,
      folding: false,
      toolbar: false,
      wrap: true,
    })
    await settle()
    expect(wrapper.find('.cm-lineNumbers').exists()).toBe(false)
    expect(wrapper.find('.cm-foldGutter').exists()).toBe(false)
    expect(wrapper.text()).not.toContain('Format')
    expect(wrapper.find('.cm-lineWrapping').exists()).toBe(true)
  })

  it('takes provider defaults and both themes', async () => {
    for (const theme of ['material', 'normal'] as const) {
      const { wrapper } = editor({ modelValue: '{}' }, {
        theme,
        defaults: {
          MJsonEditor: { toolbar: false, size: 'lg' },
        },
      })
      await settle()
      expect(wrapper.text()).not.toContain('Format')
      expect(wrapper.find('.font-mono').classes()).toContain('text-[0.9375rem]')
      wrapper.unmount()
    }
  })

  it('takes classes for its parts and the buttons in it', async () => {
    const { wrapper } = editor({
      modelValue: '{}',
      ui: {
        frame: 'z-frame',
        toolbar: 'z-toolbar',
        editor: 'z-editor',
        format: 'z-format',
        formatLabel: 'z-format-label',
        copyButton: 'z-copy',
        position: 'z-position',
      },
    })
    await settle()
    for (const name of [
      'z-frame',
      'z-toolbar',
      'z-editor',
      'z-position',
      'z-copy',
    ])
      expect(wrapper.findAll(`.${name}`), name).toHaveLength(1)
    expect(wrapper.find('.z-format').element.tagName).toBe('BUTTON')
    expect(wrapper.find('.z-format-label').text()).toBe('Format')
    expect(wrapper.find('.z-editor .cm-editor').exists()).toBe(true)
  })

  it('renders the text on the server, and hydrates without warnings', async () => {
    const component = {
      render: () => h(MJsonEditor, { label: 'Payload', modelValue: '{"a": 1}' }),
    }
    const server = createSSRApp(component)
    server.use(createMuz({ syncRoot: false }))
    const html = await renderToString(server)
    expect(html).toContain('<pre')
    expect(html).toContain('{&quot;a&quot;: 1}')
    expect(html).not.toContain('cm-editor')
    const root = document.createElement('div')
    root.innerHTML = html
    document.body.append(root)
    const app = createSSRApp(component)
    app.use(createMuz({ syncRoot: false }))
    const warnings: unknown[] = []
    app.config.warnHandler = message => warnings.push(message)
    app.mount(root)
    await settle()
    expect(warnings).toEqual([])
    expect(root.querySelector('.cm-editor')).not.toBeNull()
    expect(root.querySelector('pre')).toBeNull()
    app.unmount()
    root.remove()
  })
})
