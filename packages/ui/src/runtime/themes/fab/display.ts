import type { ThemeRecipe } from '../../utils/themes'
import { alertFab } from '../../components/alert/alert.fab'
import { alertMaterial } from '../../components/alert/alert.material'
import { avatarFab, avatarGroupFab } from '../../components/avatar/avatar.fab'
import { avatarGroupMaterial, avatarMaterial } from '../../components/avatar/avatar.material'
import { badgeFab } from '../../components/badge/badge.fab'
import { badgeMaterial } from '../../components/badge/badge.material'
import { cardGroupFab } from '../../components/card/card-group.fab'
import { cardFab, cardSectionFab } from '../../components/card/card.fab'
import { cardGroupMaterial, cardMaterial, cardSectionMaterial } from '../../components/card/card.material'
import { chipFab } from '../../components/chip/chip.fab'
import { chipMaterial } from '../../components/chip/chip.material'
import { codeBlockFab } from '../../components/code-block/code-block.fab'
import { codeBlockMaterial } from '../../components/code-block/code-block.material'
import { codeGroupFab } from '../../components/code-group/code-group.fab'
import { codeGroupMaterial } from '../../components/code-group/code-group.material'
import { copyButtonFab } from '../../components/copy-button/copy-button.fab'
import { copyButtonMaterial } from '../../components/copy-button/copy-button.material'
import { descriptionListFab } from '../../components/description-list/description-list.fab'
import { descriptionListMaterial } from '../../components/description-list/description-list.material'
import { emptyStateFab } from '../../components/empty-state/empty-state.fab'
import { emptyStateMaterial } from '../../components/empty-state/empty-state.material'
import { fabMenuFab } from '../../components/fab/fab-menu.fab'
import { fabFab } from '../../components/fab/fab.fab'
import { fabMaterial, fabMenuMaterial } from '../../components/fab/fab.material'
import { fileIconFab } from '../../components/file-icon/file-icon.fab'
import { fileIconMaterial } from '../../components/file-icon/file-icon.material'
import { highlightFab } from '../../components/highlight/highlight.fab'
import { highlightMaterial } from '../../components/highlight/highlight.material'
import { logViewerFab } from '../../components/log-viewer/log-viewer.fab'
import { logViewerMaterial } from '../../components/log-viewer/log-viewer.material'
import { progressBarFab } from '../../components/progress-bar/progress-bar.fab'
import { progressBarMaterial } from '../../components/progress-bar/progress-bar.material'
import { progressCircleFab } from '../../components/progress-circle/progress-circle.fab'
import { progressCircleMaterial } from '../../components/progress-circle/progress-circle.material'
import { segmentedButtonFab } from '../../components/segmented-button/segmented-button.fab'
import { segmentedButtonMaterial } from '../../components/segmented-button/segmented-button.material'
import { skeletonFab } from '../../components/skeleton/skeleton.fab'
import { skeletonMaterial } from '../../components/skeleton/skeleton.material'
import { statusDotFab } from '../../components/status-dot/status-dot.fab'
import { statusDotMaterial } from '../../components/status-dot/status-dot.material'
import { statusTrackerFab } from '../../components/status-tracker/status-tracker.fab'
import { statusTrackerMaterial } from '../../components/status-tracker/status-tracker.material'
import { tableFab } from '../../components/table/table.fab'
import { tableMaterial } from '../../components/table/table.material'
import { tagFab, tagGroupFab } from '../../components/tag/tag.fab'
import { tagGroupMaterial, tagMaterial } from '../../components/tag/tag.material'
import { timelineItemFab } from '../../components/timeline/timeline-item.fab'
import { timelineItemMaterial } from '../../components/timeline/timeline.material'
import { themeRecipe } from '../../utils/themes'

/** Fab recipes for the display components, as `themeRecipe(<name>Material, <name>Fab)` pairs. */
export const displayRecipes: ThemeRecipe[] = [
  themeRecipe(cardMaterial, cardFab),
  themeRecipe(cardSectionMaterial, cardSectionFab),
  themeRecipe(cardGroupMaterial, cardGroupFab),
  themeRecipe(chipMaterial, chipFab),
  themeRecipe(tagMaterial, tagFab),
  themeRecipe(tagGroupMaterial, tagGroupFab),
  themeRecipe(badgeMaterial, badgeFab),
  themeRecipe(avatarMaterial, avatarFab),
  themeRecipe(avatarGroupMaterial, avatarGroupFab),
  themeRecipe(alertMaterial, alertFab),
  themeRecipe(emptyStateMaterial, emptyStateFab),
  themeRecipe(descriptionListMaterial, descriptionListFab),
  themeRecipe(timelineItemMaterial, timelineItemFab),
  themeRecipe(tableMaterial, tableFab),
  themeRecipe(statusDotMaterial, statusDotFab),
  themeRecipe(statusTrackerMaterial, statusTrackerFab),
  themeRecipe(skeletonMaterial, skeletonFab),
  themeRecipe(progressBarMaterial, progressBarFab),
  themeRecipe(progressCircleMaterial, progressCircleFab),
  themeRecipe(highlightMaterial, highlightFab),
  themeRecipe(codeBlockMaterial, codeBlockFab),
  themeRecipe(codeGroupMaterial, codeGroupFab),
  themeRecipe(logViewerMaterial, logViewerFab),
  themeRecipe(fileIconMaterial, fileIconFab),
  themeRecipe(copyButtonMaterial, copyButtonFab),
  themeRecipe(fabMaterial, fabFab),
  themeRecipe(fabMenuMaterial, fabMenuFab),
  themeRecipe(segmentedButtonMaterial, segmentedButtonFab),
]
