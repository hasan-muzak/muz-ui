import type { ThemeRecipe } from '../../utils/themes'
import { commandCenterFab } from '../../components/command-center/command-center.fab'
import { commandCenterMaterial } from '../../components/command-center/command-center.material'
import { dialogFab } from '../../components/dialog/dialog.fab'
import { dialogMaterial } from '../../components/dialog/dialog.material'
import { drawerFab } from '../../components/drawer/drawer.fab'
import { drawerMaterial } from '../../components/drawer/drawer.material'
import { menuFab } from '../../components/menu/menu.fab'
import { menuMaterial } from '../../components/menu/menu.material'
import { notificationsFab } from '../../components/notifications/notifications.fab'
import { notificationsMaterial } from '../../components/notifications/notifications.material'
import { popoverFab } from '../../components/popover/popover.fab'
import { popoverMaterial } from '../../components/popover/popover.material'
import { selectFab } from '../../components/select/select.fab'
import { selectMaterial } from '../../components/select/select.material'
import { snackbarFab, snackbarHostFab } from '../../components/snackbar/snackbar.fab'
import { snackbarHostMaterial, snackbarMaterial } from '../../components/snackbar/snackbar.material'
import { tooltipFab } from '../../components/tooltip/tooltip.fab'
import { tooltipMaterial } from '../../components/tooltip/tooltip.material'
import { themeRecipe } from '../../utils/themes'

/** Fab recipes for the overlays components, as `themeRecipe(<name>Material, <name>Fab)` pairs. */
export const overlaysRecipes: ThemeRecipe[] = [
  themeRecipe(commandCenterMaterial, commandCenterFab),
  themeRecipe(dialogMaterial, dialogFab),
  themeRecipe(drawerMaterial, drawerFab),
  themeRecipe(menuMaterial, menuFab),
  themeRecipe(notificationsMaterial, notificationsFab),
  themeRecipe(popoverMaterial, popoverFab),
  themeRecipe(selectMaterial, selectFab),
  themeRecipe(snackbarMaterial, snackbarFab),
  themeRecipe(snackbarHostMaterial, snackbarHostFab),
  themeRecipe(tooltipMaterial, tooltipFab),
]
