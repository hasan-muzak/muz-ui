<template>
  <MPageHeader class="w-full" description="ada@example.com · Owner">
    <template #leading>
      <MAvatar name="Ada Lovelace" size="lg" />
    </template>
    <template #title>
      Ada Lovelace
    </template>
    <template #meta>
      <MBadge label="You" color="neutral" />
    </template>
    <template #actions>
      <MButton variant="outlined">
        Edit profile
      </MButton>
    </template>
  </MPageHeader>
</template>
