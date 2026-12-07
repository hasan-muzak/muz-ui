<template>
  <div class="grid gap-3">
    <MStatusDot status="operational" label="All systems operational" />
    <MStatusDot status="degraded">
      <span><strong class="font-medium">Search</strong> is slower than usual</span>
    </MStatusDot>
    <MButton variant="outlined" size="sm">
      <MStatusDot status="down" label="2 failing checks" size="sm" />
    </MButton>
  </div>
</template>
