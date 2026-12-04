<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MTextField label="Name" autocomplete="name" />
    <MTextField type="email" label="Email" autocomplete="email" />
    <MTextField type="password" label="Password" autocomplete="new-password" />
    <MTextField type="url" label="Website" autocomplete="url" />
    <MTextField type="tel" label="Phone" autocomplete="tel" />
    <MTextField type="search" label="Search" />
  </div>
</template>
