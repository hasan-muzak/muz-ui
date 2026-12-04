<template>
  <form class="grid w-full max-w-xs gap-4 rounded-lg border border-outline-variant p-6" @submit.prevent>
    <h3 class="text-title-lg">
      Log in
    </h3>
    <MTextField name="email" type="email" label="Email" icon="mail" autocomplete="username" required />
    <MTextField name="password" type="password" label="Password" icon="lock" autocomplete="current-password" required>
      <template #description>
        <a href="#log-in">Forgot your password?</a>
      </template>
    </MTextField>
    <MCheckbox name="remember" label="Stay logged in" />
    <MButton type="submit" block>
      Log in
    </MButton>
  </form>
</template>
