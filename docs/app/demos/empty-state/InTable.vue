<script setup lang="ts">
const columns = [
  { key: 'name', label: 'Name' },
  { key: 'role', label: 'Role' },
  { key: 'joined', label: 'Joined' },
]
</script>

<template>
  <div class="grid w-full grid-cols-1 gap-4 lg:grid-cols-2">
    <MCard title="Members" flush>
      <MTable :rows="[]" :columns="columns" label="Members" empty-text="No members yet" />
    </MCard>
    <MCard title="Invoices" flush>
      <MTable :rows="[]" :columns="columns" label="Invoices">
        <template #empty>
          <MEmptyState size="sm" icon="receipt_long" title="No invoices" description="Invoices show up here after the first payment." class="p-0">
            <template #actions>
              <MButton size="sm" variant="outlined">
                Add a payment method
              </MButton>
            </template>
          </MEmptyState>
        </template>
      </MTable>
    </MCard>
  </div>
</template>
