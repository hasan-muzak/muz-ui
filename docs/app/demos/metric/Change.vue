<template>
  <MCardGroup :columns="{ base: 1, sm: 2, lg: 4 }" class="w-full">
    <MMetric title="Orders" :value="1_920" :previous="1_610" description="Higher is better" />
    <MMetric title="Failed payments" :value="38" :previous="21" better="lower" description="Lower is better" />
    <MMetric title="Page views" :value="74_200" :previous="80_100" better="none" description="Neither" />
    <MMetric title="Conversion" :value="0.034" :previous="0.029" change="difference" :format="{ style: 'percent', maximumFractionDigits: 1 }" description="By how much, not in percent" />
  </MCardGroup>
</template>
