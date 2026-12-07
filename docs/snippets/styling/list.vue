<template>
  <MList :ui="{ itemTitle: 'font-medium' }">
    <MListItem title="Inbox" />
    <MListItem title="Spam" :ui="{ title: 'text-error' }" />
  </MList>
</template>
