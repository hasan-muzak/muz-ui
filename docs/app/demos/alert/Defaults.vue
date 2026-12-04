<template>
  <MProvider :defaults="{ MAlert: { variant: 'outlined', closable: true, closeLabel: 'Kapat' } }">
    <MAlert title="Kaydedildi" color="success" />
    <MAlert title="Bağlantı kesildi" color="error" variant="filled" />
  </MProvider>
</template>
