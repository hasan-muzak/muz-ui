<template>
  <MEmptyState
    variant="dashed"
    size="lg"
    color="primary"
    icon="rocket_launch"
    :orbit="['bolt', 'code', 'cloud', 'shield', 'monitoring', 'dns']"
    :level="2"
    title="Deploy your first project"
    description="Connect a repository, and every push goes live on its own address."
    class="w-full"
  >
    <template #actions>
      <MButton icon="add">
        New project
      </MButton>
      <MButton variant="text">
        Import
      </MButton>
    </template>
    Or read <a href="#" class="text-primary underline">how deploys work</a>.
  </MEmptyState>
</template>
