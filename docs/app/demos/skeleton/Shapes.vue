<template>
  <div class="grid w-full max-w-xs gap-4">
    <MSkeleton label="Loading" />
    <MSkeleton :lines="3" />
    <MSkeleton shape="circle" class="size-10" />
    <MSkeleton shape="box" class="h-24" />
  </div>
</template>
