<template>
  <div class="grid gap-6">
    <MOtpField aria-label="Code" :group-size="3" />
    <MOtpField aria-label="Code" :group-size="3" joined />
    <MOtpField aria-label="Code" joined :length="4" />
    <MOtpField aria-label="Code" :group-size="2" joined>
      <template #separator>
        :
      </template>
    </MOtpField>
  </div>
</template>
