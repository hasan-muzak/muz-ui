<template>
  <MFileField class="w-full max-w-72" label="Photo" accept="image/*" :max-size="1_048_576" description="PNG or JPG, up to 1 MB" size-message="{name} is too large. {max} is possible." />
</template>
