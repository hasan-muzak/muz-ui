import type { Component } from 'vue'

const components = import.meta.glob<Component>('../demos/**/*.vue', { eager: true, import: 'default' })
const sources = import.meta.glob<string>('../demos/**/*.vue', { eager: true, query: '?raw', import: 'default' })

export interface Demo {
  /** The compiled SFC: what is rendered until the code is edited. */
  component: Component
  /** The whole file. */
  source: string
  /** The inside of `<template>`, dedented. */
  template: string
  /** Template-only demos can be edited in the page. */
  editable: boolean
}

function innerTemplate(source: string): string {
  const match = source.match(/<template>\n([\s\S]*)\n<\/template>/)
  if (!match)
    return source.trim()
  return match[1]!.split('\n').map(line => line.replace(/^ {2}/, '')).join('\n')
}

/** `getDemo('button/Variants')` → `app/demos/button/Variants.vue`. */
export function getDemo(name: string): Demo {
  const key = `../demos/${name}.vue`
  const component = components[key]
  const source = sources[key]
  if (!component || source === undefined)
    throw new Error(`Unknown demo "${name}". Expected app/demos/${name}.vue`)
  return {
    component,
    source: source.trim(),
    template: innerTemplate(source),
    editable: !/<script[\s>]/.test(source),
  }
}
