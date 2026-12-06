<template>
  <MAvatar name="Ada Lovelace" :ui="{ box: 'rounded-md', initials: 'font-bold' }" />
  <MAvatarGroup
    :avatars="[{ name: 'Ada Lovelace' }, { name: 'Alan Turing' }, { name: 'Grace Hopper' }, { name: 'Edsger Dijkstra' }, { name: 'Barbara Liskov' }]"
    :max="3"
    :ui="{ avatarBox: 'rounded-md', moreBox: 'rounded-md bg-primary text-on-primary', name: 'font-medium' }"
  />
</template>
