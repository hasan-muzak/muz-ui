<template>
  <form class="flex w-full max-w-xs items-start gap-2" @submit.prevent>
    <MTextField label="Date" mask="##.##.####" required pattern=".{10}" title="Day, month and year" />
    <MButton type="submit">
      Save
    </MButton>
  </form>
</template>
