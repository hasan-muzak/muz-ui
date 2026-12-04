/**
 * Minimal styles for markup a consumer puts inside a text part (links, lists,
 * paragraphs), because Tailwind's reset removes the browser's own.
 */
export const RICH_TEXT = [
  '[&_a]:font-medium [&_a]:underline [&_a]:underline-offset-2',
  '[&_ul]:list-disc [&_ul]:ps-4 [&_ol]:list-decimal [&_ol]:ps-4',
  '[&_p+p]:mt-2 [&_p+ul]:mt-1 [&_p+ol]:mt-1',
]
