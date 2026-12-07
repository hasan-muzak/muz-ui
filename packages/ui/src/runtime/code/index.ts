/**
 * `@badelellc/ui/code` — syntax-highlighted code blocks and groups of files (Shiki), and the
 * logos of file kinds.
 * A separate entry so apps that show no code do not bundle the grammars.
 */
export type { CodeBlockProps, CodeBlockSlots } from '../components/code-block/code-block'
export { default as MCodeBlock } from '../components/code-block/CodeBlock.vue'
export type { CodeGroupFile, CodeGroupProps, CodeGroupSlots } from '../components/code-group/code-group'
export { default as MCodeGroup } from '../components/code-group/CodeGroup.vue'
export type { FileLogo, FileLogoResolver } from '../utils/file-logo'
export { fileLogo, languageOf } from './file-logos'
export { highlight, registerLanguages } from './highlighter'
