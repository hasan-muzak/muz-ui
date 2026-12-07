<script setup lang="ts">
import type { AuthMessages } from '@badelellc/ui'

/** Turkish, for a part of the texts. The rest stay English until they are given too. */
const tr: Partial<AuthMessages> = {
  signInTitleApp: '{app} hesabınıza giriş yapın',
  signInDescription: 'Tekrar hoş geldiniz.',
  email: 'E-posta',
  password: 'Parola',
  remember: 'Beni hatırla',
  forgotPassword: 'Parolanızı mı unuttunuz?',
  signIn: 'Giriş yap',
  signingIn: 'Giriş yapılıyor…',
  continueWith: '{provider} ile devam et',
  or: 'veya',
  noAccount: 'Hesabınız yok mu?',
  signUpLink: 'Kaydolun',
  emailRequired: 'E-posta adresinizi girin.',
  emailInvalid: 'Geçerli bir e-posta adresi girin.',
  passwordRequired: 'Parolanızı girin.',
  legalNotice: 'Devam ederek {links} kabul etmiş olursunuz.',
}
const legal = [
  { label: 'Kullanım Koşulları', href: '#terms' },
  { label: 'Gizlilik Politikası', href: '#privacy' },
]
</script>

<template>
  <MProvider locale="tr">
    <div class="w-full max-w-sm rounded-2xl border border-outline-variant bg-surface p-8">
      <MAuth layout="plain" app-name="Acme" :messages="tr" :legal="legal" :providers="['apple', 'google']" remember />
    </div>
  </MProvider>
</template>
