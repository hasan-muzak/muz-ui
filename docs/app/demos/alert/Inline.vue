<template>
  <MAlert layout="inline" color="warning" description="Your trial ends in 3 days." closable>
    <template #actions>
      <MButton>Upgrade</MButton>
    </template>
  </MAlert>
  <MAlert layout="inline" variant="outlined" icon="cookie" title="We use one cookie" description="It keeps you signed in. Nothing is shared.">
    <template #actions="{ close }">
      <MButton @click="close">Decline</MButton>
      <MButton variant="filled" @click="close">Accept</MButton>
    </template>
  </MAlert>
</template>
