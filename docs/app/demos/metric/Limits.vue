<template>
  <MCardGroup joined surface :columns="{ base: 1, md: 3 }" class="w-full">
    <MMetric title="Build minutes" :value="412" :max="500" description="Resets on Dec 31" />
    <MMetric title="Storage" :value="1.24" :max="10" :format="{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 2 }" description="Of your plan" />
    <MMetric title="Seats" :value="10" :max="10" description="Add more in billing" />
  </MCardGroup>
</template>
