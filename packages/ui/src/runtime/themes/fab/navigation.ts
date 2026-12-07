import type { ThemeRecipe } from '../../utils/themes'
import { accordionFab } from '../../components/accordion/accordion.fab'
import { accordionMaterial } from '../../components/accordion/accordion.material'
import { appBarFab } from '../../components/app-bar/app-bar.fab'
import { appBarMaterial } from '../../components/app-bar/app-bar.material'
import { appLayoutFab } from '../../components/app-layout/app-layout.fab'
import { appLayoutMaterial } from '../../components/app-layout/app-layout.material'
import { breadcrumbFab } from '../../components/breadcrumb/breadcrumb.fab'
import { breadcrumbMaterial } from '../../components/breadcrumb/breadcrumb.material'
import { dividerFab } from '../../components/divider/divider.fab'
import { dividerMaterial } from '../../components/divider/divider.material'
import { listFab } from '../../components/list/list.fab'
import { listMaterial } from '../../components/list/list.material'
import { navigationRailFab } from '../../components/navigation-rail/navigation-rail.fab'
import { navigationRailMaterial } from '../../components/navigation-rail/navigation-rail.material'
import { pageHeaderFab } from '../../components/page-header/page-header.fab'
import { pageHeaderMaterial } from '../../components/page-header/page-header.material'
import { paginationFab } from '../../components/pagination/pagination.fab'
import { paginationMaterial } from '../../components/pagination/pagination.material'
import { sidebarFab } from '../../components/sidebar/sidebar.fab'
import { sidebarMaterial } from '../../components/sidebar/sidebar.material'
import { stepperFab } from '../../components/stepper/stepper.fab'
import { stepperMaterial } from '../../components/stepper/stepper.material'
import { tabsFab } from '../../components/tabs/tabs.fab'
import { tabsMaterial } from '../../components/tabs/tabs.material'
import { treeFab } from '../../components/tree/tree.fab'
import { treeMaterial } from '../../components/tree/tree.material'
import { themeRecipe } from '../../utils/themes'

/** Fab recipes for the navigation components, as `themeRecipe(<name>Material, <name>Fab)` pairs. */
export const navigationRecipes: ThemeRecipe[] = [
  themeRecipe(accordionMaterial, accordionFab),
  themeRecipe(appBarMaterial, appBarFab),
  themeRecipe(appLayoutMaterial, appLayoutFab),
  themeRecipe(breadcrumbMaterial, breadcrumbFab),
  themeRecipe(dividerMaterial, dividerFab),
  themeRecipe(listMaterial, listFab),
  themeRecipe(navigationRailMaterial, navigationRailFab),
  themeRecipe(pageHeaderMaterial, pageHeaderFab),
  themeRecipe(paginationMaterial, paginationFab),
  themeRecipe(sidebarMaterial, sidebarFab),
  themeRecipe(stepperMaterial, stepperFab),
  themeRecipe(tabsMaterial, tabsFab),
  themeRecipe(treeMaterial, treeFab),
]
