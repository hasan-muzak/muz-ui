import type { ThemeRecipe } from '../../utils/themes'
import { barListFab } from '../../components/bar-list/bar-list.fab'
import { barListMaterial } from '../../components/bar-list/bar-list.material'
import { categoryBarFab } from '../../components/category-bar/category-bar.fab'
import { categoryBarMaterial } from '../../components/category-bar/category-bar.material'
import { chartFab } from '../../components/chart/chart.fab'
import { chartMaterial } from '../../components/chart/chart.material'
import { cohortTableFab } from '../../components/cohort-table/cohort-table.fab'
import { cohortTableMaterial } from '../../components/cohort-table/cohort-table.material'
import { funnelChartFab } from '../../components/funnel-chart/funnel-chart.fab'
import { funnelChartMaterial } from '../../components/funnel-chart/funnel-chart.material'
import { ganttChartFab } from '../../components/gantt-chart/gantt-chart.fab'
import { ganttChartMaterial } from '../../components/gantt-chart/gantt-chart.material'
import { gaugeFab } from '../../components/gauge/gauge.fab'
import { gaugeMaterial } from '../../components/gauge/gauge.material'
import { histogramFab } from '../../components/histogram/histogram.fab'
import { histogramMaterial } from '../../components/histogram/histogram.material'
import { metricFab } from '../../components/metric/metric.fab'
import { metricMaterial } from '../../components/metric/metric.material'
import { sankeyChartFab } from '../../components/sankey-chart/sankey-chart.fab'
import { sankeyChartMaterial } from '../../components/sankey-chart/sankey-chart.material'
import { treemapFab } from '../../components/treemap/treemap.fab'
import { treemapMaterial } from '../../components/treemap/treemap.material'
import { themeRecipe } from '../../utils/themes'

/**
 * Fab recipes for the charts, as `themeRecipe(<name>Material, <name>Fab)` pairs. `chart` covers
 * every chart drawn with the shared parts (line, area, bar, donut, radar, heatmap, geo, scatter).
 * The chart card has no parts of its own to restyle, so it keeps Normal's.
 */
export const chartsRecipes: ThemeRecipe[] = [
  themeRecipe(barListMaterial, barListFab),
  themeRecipe(categoryBarMaterial, categoryBarFab),
  themeRecipe(chartMaterial, chartFab),
  themeRecipe(cohortTableMaterial, cohortTableFab),
  themeRecipe(funnelChartMaterial, funnelChartFab),
  themeRecipe(gaugeMaterial, gaugeFab),
  themeRecipe(treemapMaterial, treemapFab),
  themeRecipe(sankeyChartMaterial, sankeyChartFab),
  themeRecipe(ganttChartMaterial, ganttChartFab),
  themeRecipe(histogramMaterial, histogramFab),
  themeRecipe(metricMaterial, metricFab),
]
