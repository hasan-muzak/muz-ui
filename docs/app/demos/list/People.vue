<script setup>
const people = [
  { name: 'Ada Lovelace', role: 'Owner', picture: 'https://i.pravatar.cc/80?img=47' },
  { name: 'Alan Turing', role: 'Can edit', picture: 'https://i.pravatar.cc/80?img=12' },
  { name: 'Grace Hopper', role: 'Can view', picture: 'https://i.pravatar.cc/80?img=32' },
]
</script>

<template>
  <MList variant="flush" size="lg" divided bordered class="w-80 py-0">
    <MListItem v-for="person in people" :key="person.name" :title="person.name" :description="person.role" :avatar="person.picture" />
  </MList>
</template>
