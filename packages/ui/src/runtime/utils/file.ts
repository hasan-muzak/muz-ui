import type { LabelColor } from './tone'

export type FileKind = 'image' | 'video' | 'audio' | 'document' | 'sheet' | 'slides' | 'pdf' | 'archive' | 'code' | 'other'

const EXTENSIONS: Record<Exclude<FileKind, 'other'>, string> = {
  image: 'png jpg jpeg gif webp avif svg heic heif bmp tif tiff ico',
  video: 'mp4 mov webm mkv avi m4v',
  audio: 'mp3 wav ogg m4a flac aac opus',
  document: 'doc docx odt rtf txt md pages',
  sheet: 'xls xlsx ods csv tsv numbers',
  slides: 'ppt pptx odp key',
  pdf: 'pdf',
  archive: 'zip rar 7z tar gz tgz bz2 dmg iso',
  code: 'js ts jsx tsx vue css scss html json xml yml yaml toml sh py rb go rs php java c cpp sql',
}
const KIND_OF = new Map<string, FileKind>(Object.entries(EXTENSIONS).flatMap(([kind, list]) => list.split(' ').map(extension => [extension, kind as FileKind] as const)))

export const KIND_COLOR: Record<FileKind, LabelColor> = {
  image: 'tertiary',
  video: 'primary',
  audio: 'primary',
  document: 'info',
  sheet: 'success',
  slides: 'warning',
  pdf: 'error',
  archive: 'secondary',
  code: 'secondary',
  other: 'neutral',
}

/** `Report.final.PDF` → `pdf`. A name that starts with a dot has no extension. */
export function extensionOf(name: string): string {
  const dot = name.lastIndexOf('.')
  return dot > 0
    ? name.slice(dot + 1).toLowerCase()
    : ''
}

/** By its extension, because the browser does not know the type of every file. */
export function kindOf(name: string): FileKind {
  return KIND_OF.get(extensionOf(name)) ?? 'other'
}

/** Whether a file fits the `accept` of a file input: `.pdf, image/*, text/csv`. */
export function isAccepted(file: { name: string, type?: string }, accept: string | undefined): boolean {
  const rules = (accept ?? '').toLowerCase().split(',').map(rule => rule.trim()).filter(Boolean)
  const type = (file.type ?? '').toLowerCase()
  const name = file.name.toLowerCase()
  return !rules.length || rules.some((rule) => {
    if (rule.startsWith('.'))
      return name.endsWith(rule)
    if (rule === '*' || rule === '*/*')
      return true
    const [group, subtype] = rule.split('/')
    // Without a type all there is to go by is the name.
    if (!type)
      return group === kindOf(name) || subtype === extensionOf(name)
    return subtype === '*'
      ? type.startsWith(`${group}/`)
      : type === rule
  })
}

/** `Quarterly report 2026.pdf` → `Quarterly report 20` and `26.pdf`. When there is too little room, the first part gives way. Short names stay whole. */
export function splitName(name: string): [start: string, end: string] {
  const extension = extensionOf(name)
  const chars = [...name]
  // As long as it is short, an extension of twenty letters is none.
  const end = Math.min(extension.length, 8) + 3
  return chars.length > Math.max(16, end + 4)
    ? [
        chars.slice(0, -end).join(''),
        chars.slice(-end).join(''),
      ]
    : [name, '']
}

const UNITS = [
  'byte',
  'kilobyte',
  'megabyte',
  'gigabyte',
  'terabyte',
]

/** `2516582` → `2.4 MB`, with 1024 bytes to the kilobyte. */
export function formatBytes(bytes: number, locale = 'en'): string {
  let value = Math.max(0, bytes)
  let unit = 0
  // 1023.96 KB would be shown as 1,024 KB.
  while (unit < UNITS.length - 1 && Math.round(value * 10) / 10 >= 1024) {
    value /= 1024
    unit++
  }
  return new Intl.NumberFormat(locale, {
    style: 'unit',
    unit: UNITS[unit],
    unitDisplay: 'short',
    maximumFractionDigits: unit < 2 || value >= 100
      ? 0
      : 1,
  }).format(value)
}
