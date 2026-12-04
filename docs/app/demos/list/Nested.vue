<template>
  <MList class="w-64">
    <MListItem title="Overview" icon="dashboard" />
    <MListItem title="Compute" icon="memory" open>
      <template #items>
        <MListItem title="Workers" active />
        <MListItem title="Containers">
          <template #items>
            <MListItem title="Images" />
            <MListItem title="Registries" />
          </template>
        </MListItem>
      </template>
    </MListItem>
    <MListItem title="Storage" icon="database">
      <template #items>
        <MListItem title="Buckets" />
        <MListItem title="Queues" />
      </template>
    </MListItem>
  </MList>
</template>
