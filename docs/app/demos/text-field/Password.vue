<template>
  <div class="grid w-full max-w-xs gap-4">
    <MTextField type="password" label="Password" model-value="correct horse" />
    <MTextField type="password" label="Without the button" :revealable="false" model-value="correct horse" />
  </div>
</template>
