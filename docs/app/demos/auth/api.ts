import type { AuthResult, AuthSubmit } from '@badelellc/ui'

/**
 * A made-up server for the demos. The password `wrong` is wrong, `locked@example.com` is
 * locked, `busy@example.com` has tried too often, and every account has two-factor on: the
 * code is 123456.
 */
export async function fakeServer({ step, values }: AuthSubmit): Promise<AuthResult | void> {
  await new Promise(resolve => setTimeout(resolve, 900))
  if (values.email === 'locked@example.com')
    return { error: 'locked' }
  if (values.email === 'busy@example.com')
    return { error: 'rate-limited', retryAfter: 10 }
  switch (step) {
    case 'sign-in':
      return values.password === 'wrong'
        ? { error: 'invalid-credentials' }
        : { step: 'otp' }
    case 'sign-up':
      return values.email === 'ada@example.com'
        ? {
            errors: { email: 'There is already an account with this email.' },
          }
        : { step: 'check-email' }
    case 'otp':
      return values.code === '123456'
        ? { step: 'sign-in', notice: 'Signed in. An app would go to its start page now.' }
        : { error: 'invalid-code' }
    case 'sso':
      return { error: 'sso-unknown' }
  }
}
