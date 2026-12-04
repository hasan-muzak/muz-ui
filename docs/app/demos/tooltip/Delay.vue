<template>
  <MTooltip :delay="0" text="No wait">
    <MButton variant="outlined">
      0 ms
    </MButton>
  </MTooltip>
  <MTooltip text="The default">
    <MButton variant="outlined">
      500 ms
    </MButton>
  </MTooltip>
  <MTooltip :delay="1000" text="Patience">
    <MButton variant="outlined">
      1000 ms
    </MButton>
  </MTooltip>
</template>
