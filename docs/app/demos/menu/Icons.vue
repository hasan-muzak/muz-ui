<template>
  <MMenu class="w-56">
    <template #trigger>
      <MButton variant="outlined" trailing-icon="arrow_drop_down">
        Edit
      </MButton>
    </template>
    <MListItem title="Cut" icon="content_cut">
      <template #trailing>
        <MKbd keys="mod+x" variant="text" />
      </template>
    </MListItem>
    <MListItem title="Copy" icon="content_copy">
      <template #trailing>
        <MKbd keys="mod+c" variant="text" />
      </template>
    </MListItem>
    <MListItem title="Paste" icon="content_paste" disabled>
      <template #trailing>
        <MKbd keys="mod+v" variant="text" />
      </template>
    </MListItem>
    <MListItem title="Select all" inset>
      <template #trailing>
        <MKbd keys="mod+a" variant="text" />
      </template>
    </MListItem>
    <MDivider />
    <MListItem title="Delete" icon="delete" color="error">
      <template #trailing>
        <MKbd keys="backspace" variant="text" />
      </template>
    </MListItem>
  </MMenu>
</template>
