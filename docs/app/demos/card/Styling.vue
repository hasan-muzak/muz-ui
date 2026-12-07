<template>
  <MCard
    title="Storage"
    description="Of the 50 GB in your plan."
    info="Files, backups and logs together."
    icon="cloud"
    loading
    class="w-full max-w-sm"
    :ui="{
      icon: 'text-primary',
      title: 'font-bold',
      info: 'text-primary',
      tooltip: 'font-mono',
      loaderBar: 'bg-tertiary',
      body: 'text-on-surface-variant',
    }"
  >
    32.4 GB used, 4.1 GB more than last month.
  </MCard>
</template>
