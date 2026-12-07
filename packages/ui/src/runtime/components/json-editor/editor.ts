import type { Diagnostic } from '@codemirror/lint'
import type { Extension } from '@codemirror/state'
import type { JsonEditorError, JsonEditorIndent } from './json-editor'
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete'
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands'
import { json } from '@codemirror/lang-json'
import { bracketMatching, ensureSyntaxTree, foldGutter, foldKeymap, HighlightStyle, indentOnInput, indentUnit, syntaxHighlighting, syntaxTree } from '@codemirror/language'
import { linter, lintGutter, lintKeymap } from '@codemirror/lint'
import { highlightSelectionMatches, search, searchKeymap } from '@codemirror/search'
import { Compartment, EditorState } from '@codemirror/state'
import { drawSelection, EditorView, highlightActiveLine, highlightActiveLineGutter, keymap, lineNumbers, placeholder } from '@codemirror/view'
import { tags } from '@lezer/highlight'

/** What can change after the editor started. */
export interface EditorOptions {
  indent: JsonEditorIndent
  lineNumbers: boolean
  folding: boolean
  wrap: boolean
  readonly: boolean
  disabled: boolean
  placeholder?: string
  /** For the editable element: its name, description and state. */
  attributes: Record<string, string>
}

export interface EditorHooks {
  /** The text changed by the user (or by a command), not by `setText`. */
  onText: (text: string) => void
  /** The cursor moved: line and column from 1. */
  onPosition: (line: number, column: number) => void
  /** Shift+Alt+F. */
  onFormat: () => void
  /** Where the text does not parse, for the lint marks. */
  error: (state: EditorState) => JsonEditorError | undefined
}

/**
 * Colours from the theme's tokens, so the editor follows the scheme and the theme without
 * being told: every one is a `light-dark()` pair or built from one. Sizes are `em`, from the
 * text size the component sets.
 */
const theme = EditorView.theme({
  '&': {
    color: 'var(--mz-color-on-surface)',
    backgroundColor: 'transparent',
    fontSize: 'inherit',
    height: 'var(--mz-editor-height, auto)',
    maxHeight: 'var(--mz-editor-max, none)',
  },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': {
    fontFamily: 'inherit',
    lineHeight: '1.6',
    overflow: 'auto',
    minHeight: 'var(--mz-editor-min, 0)',
  },
  '.cm-content': {
    caretColor: 'var(--mz-tone)',
    padding: '0.5em 0',
  },
  '.cm-line': { padding: '0 0.75em 0 0.5em' },
  '.cm-cursor, .cm-dropCursor': { borderLeftColor: 'var(--mz-tone)', borderLeftWidth: '2px' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
    backgroundColor: 'color-mix(in srgb, var(--mz-tone) 22%, transparent)',
  },
  '.cm-activeLine': { backgroundColor: 'var(--mz-row-hover)' },
  '.cm-gutters': {
    backgroundColor: 'transparent',
    color: 'var(--mz-color-on-surface-variant)',
    border: 'none',
    borderRight: '1px solid var(--mz-color-outline-variant)',
  },
  '.cm-lineNumbers .cm-gutterElement': { padding: '0 0.5em 0 1em', minWidth: '2.5em', opacity: '0.7' },
  '.cm-activeLineGutter': { backgroundColor: 'var(--mz-row-hover)', color: 'var(--mz-color-on-surface)' },
  '.cm-activeLineGutter.cm-gutterElement': { opacity: '1' },
  '.cm-foldGutter .cm-gutterElement': { padding: '0 0.25em', cursor: 'pointer' },
  '.cm-foldPlaceholder': {
    backgroundColor: 'var(--mz-color-surface-container-highest)',
    border: 'none',
    color: 'var(--mz-color-on-surface-variant)',
    padding: '0 0.35em',
    borderRadius: '0.25rem',
  },
  '&.cm-focused .cm-matchingBracket': {
    backgroundColor: 'color-mix(in srgb, var(--mz-tone) 18%, transparent)',
    outline: '1px solid color-mix(in srgb, var(--mz-tone) 45%, transparent)',
  },
  '&.cm-focused .cm-nonmatchingBracket': { backgroundColor: 'color-mix(in srgb, var(--mz-color-error) 22%, transparent)' },
  '.cm-selectionMatch': { backgroundColor: 'color-mix(in srgb, var(--mz-tone) 12%, transparent)' },
  '.cm-searchMatch': {
    backgroundColor: 'color-mix(in srgb, var(--mz-color-warning) 28%, transparent)',
    outline: '1px solid color-mix(in srgb, var(--mz-color-warning) 60%, transparent)',
  },
  '.cm-searchMatch.cm-searchMatch-selected': { backgroundColor: 'color-mix(in srgb, var(--mz-color-warning) 50%, transparent)' },
  '.cm-placeholder': { color: 'var(--mz-muted)' },
  // Lint: the error's line under the text, its mark in the gutter, its message in a bubble.
  '.cm-lintRange-error': {
    backgroundImage: 'none',
    textDecoration: 'underline wavy var(--mz-color-error)',
    textDecorationSkipInk: 'none',
    textUnderlineOffset: '0.2em',
  },
  '.cm-lint-marker-error': { content: 'none' },
  '.cm-gutter-lint': { width: '0.9em' },
  '.cm-gutter-lint .cm-gutterElement': { padding: '0' },
  '.cm-lint-marker': {
    width: '0.5em',
    height: '0.5em',
    borderRadius: '9999px',
    backgroundColor: 'var(--mz-color-error)',
    margin: '0.55em 0.2em 0',
  },
  '.cm-tooltip': {
    backgroundColor: 'var(--mz-color-surface-container-highest)',
    color: 'var(--mz-color-on-surface)',
    border: '1px solid var(--mz-color-outline-variant)',
    borderRadius: '0.5rem',
    overflow: 'hidden',
  },
  '.cm-tooltip-lint': { padding: '0' },
  '.cm-diagnostic': { padding: '0.35em 0.75em', borderLeft: 'none' },
  '.cm-diagnostic-error': { borderLeft: '3px solid var(--mz-color-error)' },
  // Search: Mod-F opens it at the top.
  '.cm-panels': {
    backgroundColor: 'var(--mz-color-surface-container)',
    color: 'var(--mz-color-on-surface)',
  },
  '.cm-panels.cm-panels-top': { borderBottom: '1px solid var(--mz-color-outline-variant)' },
  '.cm-panels.cm-panels-bottom': { borderTop: '1px solid var(--mz-color-outline-variant)' },
  '.cm-panel.cm-search': { padding: '0.4em 2em 0.4em 0.5em', fontFamily: 'var(--font-sans, inherit)', fontSize: '0.875em' },
  '.cm-panel.cm-search label': { fontSize: '1em', color: 'var(--mz-color-on-surface-variant)' },
  '.cm-panel.cm-search [name=close]': { color: 'var(--mz-color-on-surface-variant)', fontSize: '1.25em', cursor: 'pointer' },
  '.cm-textfield': {
    backgroundColor: 'var(--mz-color-surface)',
    color: 'var(--mz-color-on-surface)',
    border: '1px solid var(--mz-color-outline-variant)',
    borderRadius: '0.25rem',
    padding: '0.2em 0.5em',
    fontSize: '1em',
    outline: 'none',
  },
  '.cm-textfield:focus': { borderColor: 'var(--mz-tone)' },
  '.cm-button': {
    backgroundImage: 'none',
    backgroundColor: 'transparent',
    color: 'var(--mz-color-on-surface)',
    border: '1px solid var(--mz-color-outline-variant)',
    borderRadius: '9999px',
    padding: '0.2em 0.75em',
    fontSize: '1em',
    cursor: 'pointer',
  },
  '.cm-button:hover': { backgroundColor: 'var(--mz-row-hover)' },
  '.cm-button:active': { backgroundImage: 'none', backgroundColor: 'var(--mz-row-pressed)' },
})

/** JSON's tokens in the colours code blocks give them. */
const highlight = HighlightStyle.define([
  { tag: tags.propertyName, color: 'var(--mz-syntax-key)' },
  { tag: tags.string, color: 'var(--mz-syntax-string)' },
  { tag: tags.number, color: 'var(--mz-syntax-number)' },
  {
    tag: [tags.bool, tags.null],
    color: 'var(--mz-syntax-keyword)',
  },
  {
    tag: [
      tags.separator,
      tags.squareBracket,
      tags.brace,
      tags.punctuation,
    ],
    color: 'var(--mz-color-on-surface-variant)',
  },
  { tag: tags.invalid, color: 'var(--mz-color-error)' },
])

/** The first place the syntax tree could not read, for an engine that does not say where. */
export function firstSyntaxError(state: EditorState): number | undefined {
  let found: number | undefined
  // A long text may not be read to the end yet; give it a moment, as the lint does.
  const tree = ensureSyntaxTree(state, state.doc.length, 50) ?? syntaxTree(state)
  tree.iterate({
    enter: (node) => {
      if (found !== undefined)
        return false
      if (node.type.isError) {
        found = node.from
        return false
      }
      return undefined
    },
  })
  return found
}

function optionsExtension(options: EditorOptions): Extension {
  return [
    indentUnit.of(options.indent === '\t'
      ? '\t'
      : ' '.repeat(options.indent)),
    EditorState.tabSize.of(options.indent === '\t'
      ? 4
      : options.indent),
    options.lineNumbers
      ? [
          lineNumbers(),
          highlightActiveLineGutter(),
        ]
      : [],
    options.folding
      ? foldGutter({ openText: '⌄', closedText: '›' })
      : [],
    options.wrap
      ? EditorView.lineWrapping
      : [],
    EditorState.readOnly.of(options.readonly || options.disabled),
    EditorView.editable.of(!options.disabled),
    options.placeholder
      ? placeholder(options.placeholder)
      : [],
    EditorView.contentAttributes.of(options.attributes),
  ]
}

/**
 * The editor: CodeMirror with what a JSON editor needs and nothing else. Tab indents, so
 * keyboard users leave with Escape and then Tab, which is CodeMirror's own way out.
 */
export function createEditor(parent: HTMLElement, text: string, options: EditorOptions, hooks: EditorHooks): {
  view: EditorView
  configure: (options: EditorOptions) => void
  setText: (text: string) => void
} {
  const settings = new Compartment()
  /** Set while the text comes from the model, so it is not sent back. */
  let fromOutside = false

  const lint = linter((view): Diagnostic[] => {
    const error = hooks.error(view.state)
    if (!error)
      return []
    const from = Math.min(error.offset, view.state.doc.length)
    // Mark the character it stopped at, or the one before at the end of the text.
    const start = from === view.state.doc.length
      ? Math.max(0, from - 1)
      : from
    return [
      {
        from: start,
        to: Math.min(view.state.doc.length, start + 1),
        severity: 'error',
        message: error.message,
      },
    ]
  }, { delay: 150 })

  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: text,
      extensions: [
        settings.of(optionsExtension(options)),
        history(),
        drawSelection(),
        indentOnInput(),
        closeBrackets(),
        bracketMatching(),
        highlightActiveLine(),
        highlightSelectionMatches(),
        search({ top: true }),
        json(),
        syntaxHighlighting(highlight),
        lint,
        lintGutter(),
        theme,
        keymap.of([
          {
            key: 'Shift-Alt-f',
            run: () => {
              hooks.onFormat()
              return true
            },
          },
          ...closeBracketsKeymap,
          ...defaultKeymap,
          ...searchKeymap,
          ...historyKeymap,
          ...foldKeymap,
          ...lintKeymap,
          indentWithTab,
        ]),
        EditorView.updateListener.of((update) => {
          if (update.docChanged && !fromOutside)
            hooks.onText(update.state.doc.toString())
          if (update.docChanged || update.selectionSet) {
            const head = update.state.selection.main.head
            const line = update.state.doc.lineAt(head)
            hooks.onPosition(line.number, head - line.from + 1)
          }
        }),
      ],
    }),
  })

  return {
    view,
    configure: next => view.dispatch({
      effects: settings.reconfigure(optionsExtension(next)),
    }),
    setText: (next) => {
      const current = view.state.doc.toString()
      if (next === current)
        return
      const head = Math.min(view.state.selection.main.head, next.length)
      fromOutside = true
      try {
        view.dispatch({
          changes: { from: 0, to: current.length, insert: next },
          selection: { anchor: head },
        })
      }
      finally {
        fromOutside = false
      }
    },
  }
}
