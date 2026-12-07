<template>
  <div class="grid w-full max-w-sm gap-4">
    <MSkeleton :lines="3" :ui="{ root: 'text-body-lg', bar: 'bg-primary/15' }" />
    <MSkeleton shape="circle" class="size-12" :ui="{ bar: 'bg-tertiary/20' }" />
  </div>
</template>
