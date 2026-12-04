<template>
  <div class="grid w-full max-w-lg gap-x-4 gap-y-5 sm:grid-cols-2">
    <MTextField type="tel" label="Phone" :mask="digits => digits.startsWith('0') ? '#### ### ## ##' : '### ### ## ##'" placeholder="532 111 22 33" autocomplete="tel-national" />
    <MTextField label="Date" mask="##.##.####" placeholder="31.12.2026" />
    <MTextField label="IBAN" mask="TR## #### #### #### #### #### ##" placeholder="TR00 0000" />
    <MTextField label="Number plate" mask="## @@@ ####" placeholder="34 ABC 123" :ui="{ input: 'uppercase placeholder:normal-case' }" />
  </div>
</template>
