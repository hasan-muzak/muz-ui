<template>
  <div class="grid w-full max-w-2xl items-start gap-6 sm:grid-cols-2">
    <div class="rounded-lg border border-outline-variant p-4 text-sm">
      <MSkeleton shape="box" class="h-32" label="Loading" />
      <MSkeleton class="mt-4 w-1/2 text-base" />
      <MSkeleton :lines="2" class="mt-1" />
    </div>
    <ul class="grid gap-4">
      <li v-for="row in 4" :key="row" class="flex items-center gap-3 text-xs">
        <MSkeleton shape="circle" />
        <div class="grow">
          <MSkeleton class="w-2/5" />
          <MSkeleton class="w-4/5" />
        </div>
        <MSkeleton shape="box" class="h-5 w-12" />
      </li>
    </ul>
  </div>
</template>
