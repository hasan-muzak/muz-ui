<template>
  <div class="grid w-full max-w-xl gap-6">
    <MStepper size="xs" :model-value="1" :steps="[{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]" />
    <MStepper size="sm" :model-value="1" :steps="[{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]" />
    <MStepper size="md" :model-value="1" :steps="[{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]" />
    <MStepper size="lg" :model-value="1" :steps="[{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]" />
    <MStepper size="xl" :model-value="1" :steps="[{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]" />
    <MStepper size="lg" radius="md" :model-value="1" :steps="[{ label: 'One' }, { label: 'Two' }, { label: 'Three' }]" />
  </div>
</template>
