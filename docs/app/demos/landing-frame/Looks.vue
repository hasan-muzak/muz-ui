<template>
  <div class="flex w-full flex-col gap-6">
    <MLandingFrame
      v-for="look in ['lined', 'plain', 'cards', 'contrast', 'soft']"
      :key="look"
      :look="look"
      color="info"
      class="overflow-hidden rounded-xl border border-outline-variant"
    >
      <MLandingSection pad="sm">
        <MSectionHeader :eyebrow="look" title="The same page, another look" description="One prop on the frame changes every block inside." size="sm" />
      </MLandingSection>
      <MLandingSection :columns="3" pad="sm">
        <div v-for="name in ['Deploys', 'Rollbacks', 'Regions']" :key="name" class="flex flex-col gap-1">
          <span class="text-sm font-medium">{{ name }}</span>
          <span class="text-xs text-on-surface-variant">A sentence about it.</span>
        </div>
      </MLandingSection>
      <MLandingSection pad="sm" panel :scheme="look === 'contrast' ? 'dark' : undefined">
        <MSectionHeader title="Start for free" align="center" size="sm">
          <template #actions>
            <MButton>Sign up</MButton>
          </template>
        </MSectionHeader>
      </MLandingSection>
    </MLandingFrame>
  </div>
</template>
