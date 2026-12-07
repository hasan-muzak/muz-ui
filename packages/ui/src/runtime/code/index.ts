/**
 * `@badelellc/ui/code` — syntax-highlighted code blocks (Shiki).
 * A separate entry so apps that show no code do not bundle the grammars.
 */
export type { CodeBlockProps, CodeBlockSlots } from '../components/code-block/code-block'
export { default as MCodeBlock } from '../components/code-block/CodeBlock.vue'
export { highlight, registerLanguages } from './highlighter'
