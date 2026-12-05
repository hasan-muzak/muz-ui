<template>
  <MCard title="Query statistics" flush divided class="w-full">
    <MCardGroup joined :bordered="false" :columns="{ base: 1, md: 3 }">
      <MMetric title="Total queries" :value="940" info="Every query that was answered." />
      <MMetric title="Queries per second" :value="0.0109" :format="{ maximumFractionDigits: 4 }" info="On average, over the whole range." />
      <MMetric title="Processing time" :value="3.2672" :format="{ maximumFractionDigits: 2 }" unit="ms" info="On average, from the query to the answer." />
    </MCardGroup>
  </MCard>
</template>
