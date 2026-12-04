<template>
  <nav aria-label="Example" class="w-64">
    <MList>
      <MListItem title="Home" icon="home" to="/" />
      <MListItem title="Components" icon="widgets">
        <template #items>
          <MListItem title="List" to="/components/list" />
          <MListItem title="Menu" to="/components/menu" />
        </template>
      </MListItem>
    </MList>
  </nav>
</template>
