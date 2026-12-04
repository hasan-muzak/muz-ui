import { describe, expect, it } from 'vitest'
import { tv } from '../src/runtime/utils/tv'

/** The merger must understand the utilities this library adds to Tailwind. */
describe('tv class merging', () => {
  const merge = (base: string, override: string): string => tv({ base })({ class: override })

  it('keeps a type-scale size next to a text colour', () => {
    expect(merge('text-label-md text-on-primary', '').split(' ')).toEqual(['text-label-md', 'text-on-primary'])
  })

  it('lets a type-scale size replace a Tailwind size', () => {
    expect(merge('text-xs', 'text-label-lg')).toBe('text-label-lg')
  })

  it('lets a consumer override the pill radius', () => {
    expect(merge('rounded-pill', 'rounded-none')).toBe('rounded-none')
    expect(merge('rounded-md', 'rounded-pill')).toBe('rounded-pill')
  })

  it('resolves elevation against Tailwind shadows', () => {
    expect(merge('shadow-elevation-1', 'shadow-none')).toBe('shadow-none')
    expect(merge('shadow-sm', 'shadow-elevation-3')).toBe('shadow-elevation-3')
    expect(merge('shadow-elevation-2', 'drop-elevation-2')).toBe('drop-elevation-2')
    expect(merge('drop-elevation-2', 'shadow-none')).toBe('shadow-none')
    expect(merge('drop-elevation-2', 'drop-elevation-4 ring-2')).toBe('drop-elevation-4 ring-2')
  })

  it('keeps only the last tone', () => {
    expect(merge('tone-primary', 'tone-error')).toBe('tone-error')
  })

  it('resolves state opacities against numeric opacities', () => {
    expect(merge('opacity-hover', 'opacity-50')).toBe('opacity-50')
  })

  it('resolves custom easings', () => {
    expect(merge('ease-linear', 'ease-emphasized')).toBe('ease-emphasized')
  })
})
