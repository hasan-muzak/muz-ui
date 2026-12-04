<template>
  <MDrawer title="Customer">
    <template #trigger>
      <MButton variant="outlined">
        Open customer
      </MButton>
    </template>
    <MDrawer title="Order">
      <template #trigger>
        <MButton variant="tonal">
          Open order
        </MButton>
      </template>
      <MDialog title="Refund this order?" size="sm" role="alertdialog">
        <template #trigger>
          <MButton variant="tonal" color="error">
            Refund
          </MButton>
        </template>
        <template #actions="{ close }">
          <MButton @click="close">
            Cancel
          </MButton>
          <MButton variant="filled" color="error" @click="close">
            Refund
          </MButton>
        </template>
      </MDialog>
    </MDrawer>
  </MDrawer>
</template>
