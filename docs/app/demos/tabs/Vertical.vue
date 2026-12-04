<template>
  <MTabs orientation="vertical" class="w-full max-w-md" aria-label="Settings">
    <MTab value="profile" label="Profile" icon="person" />
    <MTab value="security" label="Security" icon="lock" />
    <MTab value="billing" label="Billing" icon="credit_card" />

    <template #panels>
      <MTabPanel value="profile">
        Your name, picture and time zone.
      </MTabPanel>
      <MTabPanel value="security">
        Password, passkeys and where you are signed in.
      </MTabPanel>
      <MTabPanel value="billing">
        Your plan, cards and invoices.
      </MTabPanel>
    </template>
  </MTabs>
</template>
