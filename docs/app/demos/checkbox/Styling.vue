<template>
  <div class="grid gap-6">
    <MCheckbox label="Beta features" badge="New" :ui="{ label: 'font-semibold', badge: 'uppercase', badgeLabel: 'tracking-wide' }" />
    <!-- optionLabel reaches every option, allLabel the one that selects all. -->
    <MCheckboxGroup
      label="Notify me about"
      select-all="Everything"
      :model-value="['mentions']"
      :options="[{ value: 'mentions', label: 'Mentions' }, { value: 'replies', label: 'Replies' }, { value: 'news', label: 'News' }]"
      :ui="{ label: 'text-primary', optionLabel: 'font-normal', allLabel: 'font-semibold' }"
    />
  </div>
</template>
