<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MNumberField label="Price" :format="{ style: 'currency', currency: 'USD' }" :min="0" :model-value="1234.5" />
    <MNumberField label="Discount" :format="{ style: 'percent' }" :min="0" :max="1" :model-value="0.15" />
    <MNumberField label="Storage" :format="{ style: 'unit', unit: 'gigabyte' }" :min="0" :model-value="250" />
    <MNumberField label="Trial" :format="{ style: 'unit', unit: 'day', unitDisplay: 'long' }" :min="1" :model-value="1" />
    <MNumberField label="With your own text" prefix="~" suffix="users" :min="0" :model-value="1500" />
    <MNumberField label="Year" :format="{ useGrouping: false }" :model-value="2026" />
  </div>
</template>
