<template>
  <div class="flex w-full max-w-lg flex-wrap items-center justify-center gap-4">
    <MButton>
      Send
      <template #trailing>
        <MKbd keys="mod+enter" size="sm" />
      </template>
    </MButton>
    <MButton variant="tonal">
      Accept
      <template #trailing>
        <MKbd keys="enter" size="sm" />
      </template>
    </MButton>
    <MButton variant="outlined" disabled>
      Cancel
      <template #trailing>
        <MKbd keys="esc" size="sm" />
      </template>
    </MButton>
    <MTooltip>
      <MButton icon="save" variant="text" aria-label="Save" />
      <template #content>
        Save <MKbd keys="mod+s" size="sm" class="ms-1" />
      </template>
    </MTooltip>
    <MMenu>
      <template #trigger>
        <MButton icon="more_vert" variant="text" aria-label="More" />
      </template>
      <MListItem title="Duplicate" icon="content_copy">
        <template #trailing>
          <MKbd keys="mod+d" variant="text" />
        </template>
      </MListItem>
      <MListItem title="Delete" icon="delete">
        <template #trailing>
          <MKbd keys="backspace" variant="text" />
        </template>
      </MListItem>
    </MMenu>
    <MTextField type="search" icon="search" class="w-full max-w-72" aria-label="Search" placeholder="Search or jump to">
      <template #trailing>
        <MKbd keys="mod+k" size="sm" />
      </template>
    </MTextField>
  </div>
</template>
