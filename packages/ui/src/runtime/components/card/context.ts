import type { ComputedRef, InjectionKey } from 'vue'
import type { CardLookProps } from './card'

export interface CardGroupContext {
  look: ComputedRef<CardLookProps>
  joined: ComputedRef<boolean>
}
export const CARD_GROUP: InjectionKey<CardGroupContext | undefined> = Symbol('muz.card.group')

export interface CardContext {
  size: ComputedRef<CardLookProps['size']>
}
/** What a section learns from its card. */
export const CARD: InjectionKey<CardContext> = Symbol('muz.card')
