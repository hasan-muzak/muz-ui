<template>
  <MMenu class="w-60" align="end">
    <template #trigger>
      <MButton variant="text">
        Ada Lovelace
      </MButton>
    </template>
    <template #header>
      <div class="font-medium">
        Ada Lovelace
      </div>
      <div class="text-on-surface-variant">
        ada@example.com
      </div>
    </template>
    <MListItem title="Profile" icon="person" href="#account-menu" />
    <MListItem title="Workspaces" icon="apartment">
      <template #items>
        <MListItem title="Analytical Engines" description="Owner" />
        <MListItem title="Royal Society" description="Member" />
      </template>
    </MListItem>
    <MDivider />
    <MListItem title="Sign out" icon="logout" />
  </MMenu>
</template>
