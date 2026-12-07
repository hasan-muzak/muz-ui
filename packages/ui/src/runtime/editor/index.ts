/**
 * `@badelellc/ui/editor` — a JSON editor (CodeMirror 6).
 * A separate entry so apps without one do not bundle the editor.
 */
export { formatJson, parseJson } from '../components/json-editor/json'
export type { JsonParse } from '../components/json-editor/json'
export type { JsonEditorError, JsonEditorIndent, JsonEditorProps, JsonEditorSize, JsonEditorSlots } from '../components/json-editor/json-editor'
export { default as MJsonEditor } from '../components/json-editor/JsonEditor.vue'
