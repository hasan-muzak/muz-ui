import type { ThemeRecipe } from '../../utils/themes'
import { authFab } from '../../components/auth/auth.fab'
import { authMaterial } from '../../components/auth/auth.material'
import { calendarFab } from '../../components/calendar/calendar.fab'
import { calendarMaterial } from '../../components/calendar/calendar.material'
import { clockFab } from '../../components/clock/clock.fab'
import { clockMaterial } from '../../components/clock/clock.material'
import { fileFieldFab } from '../../components/file-field/file-field.fab'
import { fileFieldMaterial } from '../../components/file-field/file-field.material'
import { fileUploadFab } from '../../components/file-upload/file-upload.fab'
import { fileUploadMaterial } from '../../components/file-upload/file-upload.material'
import { filtersFab } from '../../components/filters/filters.fab'
import { filtersMaterial } from '../../components/filters/filters.material'
import { jsonEditorFab } from '../../components/json-editor/json-editor.fab'
import { jsonEditorMaterial } from '../../components/json-editor/json-editor.material'
import { kanbanFab } from '../../components/kanban/kanban.fab'
import { kanbanMaterial } from '../../components/kanban/kanban.material'
import { otpFieldFab } from '../../components/otp-field/otp-field.fab'
import { otpFieldMaterial } from '../../components/otp-field/otp-field.material'
import { sliderFab } from '../../components/slider/slider.fab'
import { sliderMaterial } from '../../components/slider/slider.material'
import { sortableListFab } from '../../components/sortable-list/sortable-list.fab'
import { sortableListMaterial } from '../../components/sortable-list/sortable-list.material'
import { themeRecipe } from '../../utils/themes'

/** Fab recipes for the inputs components, as `themeRecipe(<name>Material, <name>Fab)` pairs. */
export const inputsRecipes: ThemeRecipe[] = [
  themeRecipe(authMaterial, authFab),
  themeRecipe(calendarMaterial, calendarFab),
  themeRecipe(clockMaterial, clockFab),
  themeRecipe(fileFieldMaterial, fileFieldFab),
  themeRecipe(fileUploadMaterial, fileUploadFab),
  themeRecipe(filtersMaterial, filtersFab),
  themeRecipe(jsonEditorMaterial, jsonEditorFab),
  themeRecipe(kanbanMaterial, kanbanFab),
  themeRecipe(otpFieldMaterial, otpFieldFab),
  themeRecipe(sliderMaterial, sliderFab),
  themeRecipe(sortableListMaterial, sortableListFab),
]
