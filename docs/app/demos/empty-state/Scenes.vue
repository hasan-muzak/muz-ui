<template>
  <div class="grid w-full grid-cols-1 gap-4 md:grid-cols-3">
    <MEmptyState size="sm" variant="outlined" icon="mail" title="Inbox zero" description="Every message is read." />
    <MEmptyState size="sm" variant="outlined" scene="list" icon="group" title="No members" description="Invite people to work with you." />
    <MEmptyState size="sm" variant="outlined" scene="chart" title="No data for this range" description="Choose more days, or wait for the first visits." />
  </div>
</template>
