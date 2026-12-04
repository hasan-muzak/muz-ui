<template>
  <MMenu>
    <template #trigger>
      <MButton variant="outlined" trailing-icon="arrow_drop_down">
        File
      </MButton>
    </template>
    <MListItem title="New file" icon="note_add" />
    <MListItem title="Share" icon="share">
      <template #items>
        <MListItem title="Copy link" icon="link" />
        <MListItem title="Send to" icon="send">
          <template #items>
            <MListItem title="Email" />
            <MListItem title="Slack" />
          </template>
        </MListItem>
      </template>
    </MListItem>
    <MListItem title="Print" icon="print" />
  </MMenu>
</template>
