<script setup>
const files = ['report.pdf', 'budget.xlsx', 'logo.svg']
</script>

<template>
  <MList class="w-72">
    <MListItem v-for="file in files" :key="file" :title="file" icon="description">
      <template #actions>
        <MMenu :items="[{ title: 'Rename', icon: 'edit' }, { title: 'Delete', icon: 'delete', color: 'error' }]" align="end">
          <template #trigger>
            <MButton variant="text" size="sm" icon="more_horiz" :aria-label="`Actions for ${file}`" />
          </template>
        </MMenu>
      </template>
    </MListItem>
  </MList>
</template>
