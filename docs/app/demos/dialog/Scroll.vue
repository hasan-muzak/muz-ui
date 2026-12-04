<template>
  <MDialog title="Terms of service" description="Last changed on 1 December.">
    <template #trigger>
      <MButton variant="outlined">
        Read the terms
      </MButton>
    </template>
    <p v-for="n in 20" :key="n" class="mb-3">
      {{ n }}. You may use the service for any lawful purpose, as long as it does not disturb other people who use it.
    </p>
    <template #actions="{ close }">
      <MButton @click="close">
        Decline
      </MButton>
      <MButton variant="filled" @click="close">
        Accept
      </MButton>
    </template>
  </MDialog>
</template>
