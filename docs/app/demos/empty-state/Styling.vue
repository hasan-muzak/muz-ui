<template>
  <!-- `person*` reaches the avatars of `orbit`: `personInitials` are their letters. -->
  <MEmptyState
    variant="outlined"
    scene="list"
    icon="group"
    :orbit="[{ name: 'Ada Lovelace' }, { name: 'Alan Turing' }, 'mail', 'person_add']"
    title="No members yet"
    description="Invite people to work with you."
    class="w-full max-w-xl"
    :ui="{
      title: 'text-primary',
      rowDot: 'bg-tertiary',
      personInitials: 'font-bold',
    }"
  />
</template>
