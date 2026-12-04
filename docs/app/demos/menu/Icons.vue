<template>
  <MMenu class="w-56">
    <template #trigger>
      <MButton variant="outlined" trailing-icon="arrow_drop_down">
        Edit
      </MButton>
    </template>
    <MListItem title="Cut" icon="content_cut" trailing="⌘X" />
    <MListItem title="Copy" icon="content_copy" trailing="⌘C" />
    <MListItem title="Paste" icon="content_paste" trailing="⌘V" disabled />
    <MListItem title="Select all" inset trailing="⌘A" />
    <MDivider />
    <MListItem title="Delete" icon="delete" color="error" trailing="⌫" />
  </MMenu>
</template>
