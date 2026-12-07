<script setup lang="ts">
import type { AuthLayout } from '@badelellc/ui'
import { fakeServer } from '../../demos/auth/api'

// A whole page, without the docs around it.
definePageMeta({ bare: true })

const route = useRoute()
const layouts: AuthLayout[] = ['card', 'split', 'cover']
const layout = computed<AuthLayout>(() => layouts.includes(route.query.layout as AuthLayout)
  ? route.query.layout as AuthLayout
  : 'card')
const align = computed(() => route.query.align === 'center'
  ? 'center'
  : 'start')
const legal = [
  { label: 'Terms of Service', href: '#terms' },
  { label: 'Privacy Policy', href: '#privacy' },
]
</script>

<template>
  <MAuth
    :layout="layout"
    :align="align"
    app-name="Acme"
    :providers="['google', 'github', 'apple', 'sso']"
    :legal="legal"
    remember
    @submit="fakeServer"
  >
    <template #actions>
      <MButton variant="text" size="sm" icon="arrow_back" to="/components/auth">
        Docs
      </MButton>
    </template>
    <template v-if="layout === 'cover'" #visual>
      <div class="absolute inset-0 bg-[conic-gradient(from_210deg_at_30%_40%,var(--mz-color-tertiary),var(--mz-color-info),var(--mz-color-success),var(--mz-color-tertiary))] opacity-60 blur-3xl" />
    </template>
    <template v-if="layout === 'split'" #aside>
      <p class="text-3xl font-medium text-on-surface">
        Ship on Friday. Sleep on Friday.
      </p>
      <p>Deploys that roll back by themselves, for teams of every size.</p>
    </template>
    <template #footer>
      © 2026 Acme, Inc.
    </template>
  </MAuth>
</template>
