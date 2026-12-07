<template>
  <MBreadcrumb
    :max="3"
    separator="arrow"
    :items="[
      { label: 'Drive', icon: 'hard_drive', href: '#' },
      { label: 'Projects', icon: 'folder', href: '#' },
      { label: '2026', icon: 'folder', href: '#' },
      { label: 'Design', icon: 'folder', href: '#' },
      { label: 'Banana', icon: 'folder' },
    ]"
    :ui="{
      icon: 'text-primary',
      label: 'font-medium',
      separatorIcon: 'text-outline',
      moreIcon: 'text-primary',
      menuViewport: 'min-w-48',
    }"
  />
</template>
