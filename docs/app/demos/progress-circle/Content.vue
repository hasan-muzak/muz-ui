<template>
  <MProgressCircle size="lg" aria-label="Storage" show-value :value="64" />
  <MProgressCircle size="lg" aria-label="Profile" show-value value-text="3/8" color="success" :value="3" :max="8" />
  <MProgressCircle :size="56" :thickness="3" aria-label="Your profile" :value="75">
    <MAvatar :size="44" name="Ada Lovelace" color="primary" />
  </MProgressCircle>
  <MProgressCircle aria-label="Uploading">
    <MIcon name="arrow_upward" size="1.125rem" />
  </MProgressCircle>
</template>
