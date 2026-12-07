import { buttonFab } from '../../components/button/button.fab'
import { buttonMaterial } from '../../components/button/button.material'
import { choiceFab } from '../../components/choice/choice.fab'
import { choiceMaterial } from '../../components/choice/choice.material'
import { fieldFab } from '../../components/field/field.fab'
import { fieldMaterial } from '../../components/field/field.material'
import { defineTheme, themeRecipe } from '../../utils/themes'

/**
 * The Fab theme: the look of fab.com (Epic's fabkit). Dark first, Inter, a 2px outline for
 * focus, flat fills that lighten on hover. Components it has not restyled yet use Normal's
 * recipe with Fab's tokens.
 *
 *   // Nuxt: muz: { theme: 'fab', themes: ['fab'] }, and in your CSS
 *   @import "@badelellc/ui/themes/fab.css";
 *
 *   // Vue: createMuz({ theme: 'fab', addons: [fabTheme] })
 */
export const fabTheme = defineTheme({
  name: 'fab',
  extends: 'normal',
  ripple: 'none',
  // One pair per restyled component, in the order of the component folders.
  recipes: [
    themeRecipe(buttonMaterial, buttonFab),
    themeRecipe(choiceMaterial, choiceFab),
    themeRecipe(fieldMaterial, fieldFab),
  ],
})

declare module '../../config' {
  interface ThemeRegistry {
    fab: true
  }
}
