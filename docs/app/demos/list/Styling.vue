<template>
  <MList
    class="w-72"
    :ui="{
      itemTitle: 'font-medium',
      itemIcon: 'text-primary',
      itemDescription: 'text-xs',
      itemAvatarBox: 'rounded-md',
      groupLabel: 'uppercase tracking-wide',
    }"
    :items="[
      { type: 'group',
        label: 'People',
        items: [
          { title: 'Ada Lovelace', description: 'Engineer', avatar: { name: 'Ada Lovelace' } },
          { title: 'Alan Turing', description: 'Research', avatar: { name: 'Alan Turing' } },
        ] },
      { type: 'group',
        label: 'Places',
        items: [
          { title: 'Overview', icon: 'home' },
          { title: 'Reports', icon: 'bar_chart', ui: { title: 'text-tertiary' } },
        ] },
    ]"
  />
</template>
