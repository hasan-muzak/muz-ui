<template>
  <div class="isolate h-[18rem] w-full overflow-hidden rounded-xl border border-outline-variant bg-background">
    <MSiteHeader
      brand="Acme"
      logo="deployed_code"
      layout="start"
      look="plain"
      collapse="sm"
      :sticky="false"
      :items="[
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing', active: true },
        { label: 'Company',
          links: [
            { label: 'About', icon: 'info', href: '#about' },
            { label: 'Careers', icon: 'work', href: '#careers', badge: '3' },
            { label: 'Contact', icon: 'mail', href: '#contact' },
          ] },
        { label: 'Blog', href: '#blog' },
      ]"
    >
      <template #actions>
        <MButton variant="text" size="sm" href="#sign-in">
          Sign in
        </MButton>
        <MButton variant="outlined" size="sm" href="#start">
          Sign up
        </MButton>
      </template>
    </MSiteHeader>
  </div>
</template>
