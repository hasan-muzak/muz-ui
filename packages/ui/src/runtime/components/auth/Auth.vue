<script setup lang="ts">
import type { FunctionalComponent, VNodeChild } from 'vue'
import type { ComponentDefaults } from '../../config'
import type { AlertSlots } from '../alert/alert'
import type { ButtonSlots } from '../button/button'
import type { ChoiceSlots } from '../choice/choice'
import type { DividerSlots } from '../divider/divider'
import type { FieldSlots } from '../field/field'
import type { FormFieldSlots, FormSlots } from '../form/form'
import type { OtpFieldSlots } from '../otp-field/otp-field'
import type { TabsSlots, TabValue } from '../tabs/tabs'
import type { AuthField, AuthLink, AuthMessages, AuthProps, AuthProvider, AuthResult, AuthStep, AuthValues } from './auth'
import type { AuthCheck } from './validation'
import { useEventListener, useIntervalFn } from '@vueuse/core'
import { computed, h, nextTick, onMounted, reactive, shallowRef, useTemplateRef, watch } from 'vue'
import { useDefaults } from '../../composables/useDefaults'
import { useMotionSetting } from '../../composables/useMotionSetting'
import { useMuzContext } from '../../composables/useMuz'
import { useThemeRecipe } from '../../composables/useThemeRecipe'
import { useLinkResolver } from '../../internal/useLink'
import { surfaceClass } from '../../utils/surface'
import { forwardUi, mergeUi } from '../../utils/ui'
import MAlert from '../alert/Alert.vue'
import MButton from '../button/Button.vue'
import MCheckbox from '../checkbox/Checkbox.vue'
import MDivider from '../divider/Divider.vue'
import MForm from '../form/Form.vue'
import MFormField from '../form/FormField.vue'
import MIcon from '../icon/Icon.vue'
import MOtpField from '../otp-field/OtpField.vue'
import MProvider from '../provider/Provider.vue'
import MTabPanel from '../tabs/TabPanel.vue'
import MTabs from '../tabs/Tabs.vue'
import MTextField from '../text-field/TextField.vue'
import { AUTH_MESSAGES } from './auth'
import { authMaterial } from './auth.material'
import { authNormal } from './auth.normal'
import { AuthLogo, resolveProvider } from './providers'
import { useAuthValidation } from './validation'

defineOptions({ inheritAttrs: false })

const _props = withDefaults(defineProps<AuthProps>(), {
  layout: 'card',
  visualSide: 'end',
  visualScheme: 'dark',
  size: 'md',
  socialVariant: 'outlined',
  align: 'start',
  providerLayout: 'auto',
  providerPosition: 'top',
  identifier: 'email',
  password: true,
  signUp: true,
  forgotPassword: true,
  passwordMinLength: 8,
  otpLength: 6,
  otpChannel: 'app',
  otpAutoSubmit: true,
  resendCooldown: 30,
  bordered: undefined,
  disableAnimation: undefined,
})
const slots = defineSlots<{
  /** Replaces the logo and `appName`. */
  brand?: () => unknown
  /** At the end of the header, such as a link to the website or a language. */
  actions?: () => unknown
  /** Replaces all of the header: the brand and the actions. It is never centred by `align`. */
  bar?: () => unknown
  /** What is beside the form in `split`, or behind it in `cover`: a picture, a gradient, a canvas. It fills its box; give it `absolute inset-0 size-full`. */
  visual?: () => unknown
  /** Text over the visual, at its bottom: a headline, a quote. */
  aside?: () => unknown
  /** Replaces the title and the description of a step. */
  header?: (props: { step: AuthStep, title: string, description: string }) => unknown
  /** Fields of the app's own, before the button of a step. Bind them to `values`, and they are sent with the rest. */
  fields?: (props: { step: AuthStep, values: AuthValues }) => unknown
  /** Replaces the legal text below sign in and sign up. */
  legal?: () => unknown
  /** Below everything, such as a copyright or links to help. */
  footer?: () => unknown
}>()
/** The screen that is shown. */
const step = defineModel<AuthStep>('step', { default: 'sign-in' })
/** The email, kept from one step to the next. Give it to fill the field in. */
const email = defineModel<string>('email', { default: '' })

const props = useDefaults(_props, 'MAuth')
const { animationDisabled, motionAttr } = useMotionSetting(props)
const context = useMuzContext()
const resolveLink = useLinkResolver()

const providers = computed(() => (props.providers ?? []).map(resolveProvider))
const providerLayout = computed(() => props.providerLayout === 'auto'
  ? (providers.value.length > 3
      ? 'grid'
      : 'list')
  : props.providerLayout)

const recipe = useThemeRecipe({ material: authMaterial, normal: authNormal })
const ui = computed(() => recipe.value({
  layout: props.layout,
  visualStart: props.visualSide === 'start',
  size: props.size,
  align: props.align,
  providerLayout: providerLayout.value,
}))
const part = (name: keyof NonNullable<AuthProps['ui']>) => props.ui?.[name]

/*
 * The parts of the components inside, under their prefixes. Where this page's own part is the
 * child's class (`tabs`, `provider`, `form`), the child's root is left out. `fieldProps`,
 * `otpProps`, `buttonProps` and `providerProps` may bring a `ui` of their own: this one's wins.
 */
const without = <S extends object>(ui: S | undefined): S | undefined => ui && { ...ui, root: undefined }
const tabsUi = computed(() => without(forwardUi<TabsSlots>(props.ui, 'tabs')))
const providerUi = computed(() => mergeUi(props.providerProps?.ui, without(forwardUi<ButtonSlots>(props.ui, 'provider'))))
const formUi = computed(() => without(forwardUi<FormSlots>(props.ui, 'form')))
const fieldUi = computed(() => forwardUi<FormFieldSlots>(props.ui, 'field'))
const inputUi = computed(() => mergeUi(props.fieldProps?.ui, forwardUi<FieldSlots>(props.ui, 'input')))
const codeUi = computed(() => mergeUi(props.otpProps?.ui, forwardUi<OtpFieldSlots>(props.ui, 'code')))
const checkboxUi = computed(() => forwardUi<ChoiceSlots>(props.ui, 'checkbox'))
const submitUi = computed(() => mergeUi(props.buttonProps?.ui, forwardUi<ButtonSlots>(props.ui, 'submit')))
const magicUi = computed(() => forwardUi<ButtonSlots>(props.ui, 'magic'))
const dividerUi = computed(() => forwardUi<DividerSlots>(props.ui, 'divider'))
const noticeUi = computed(() => forwardUi<AlertSlots>(props.ui, 'notice'))
const errorUi = computed(() => forwardUi<AlertSlots>(props.ui, 'error'))

/* ── Texts ── */

const messages = computed<AuthMessages>(() => ({
  ...AUTH_MESSAGES,
  ...props.messages,
  errors: {
    ...AUTH_MESSAGES.errors,
    ...props.messages?.errors,
  },
}))

/* ── Waiting: sending a code again, and trying again after too many attempts ── */

function useCountdown() {
  const left = shallowRef(0)
  const timer = useIntervalFn(() => {
    left.value = Math.max(0, left.value - 1)
    if (!left.value)
      timer.pause()
  }, 1000, { immediate: false })
  return {
    left,
    start(seconds: number): void {
      left.value = Math.max(0, Math.ceil(seconds))
      if (left.value)
        timer.resume()
      else
        timer.pause()
    },
  }
}
const resendWait = useCountdown()
const retryWait = useCountdown()

/** A text with `{app}`, `{email}`, `{seconds}` and the others filled in. */
function fill(text: string, extra: Record<string, string> = {}): string {
  const values: Record<string, string> = {
    app: props.appName ?? '',
    email: email.value,
    length: String(props.otpLength),
    min: String(props.passwordMinLength),
    seconds: String(retryWait.left.value || resendWait.left.value),
    ...extra,
  }
  return text.replace(/\{(\w+)\}/g, (all, key: string) => values[key] ?? all)
}

/* ── What is filled in ── */

const values = reactive<AuthValues & { username: string, password: string, confirm: string, name: string, code: string, remember: boolean, consent: boolean }>({
  username: '',
  password: '',
  confirm: '',
  name: '',
  code: '',
  remember: false,
  consent: false,
})
const KNOWN = new Set([
  'email',
  'username',
  'password',
  'confirm',
  'name',
  'code',
  'remember',
  'consent',
])

/** The fields of each step. */
const fields = computed<AuthField[]>(() => {
  const id: AuthField = props.identifier === 'username'
    ? 'username'
    : 'email'
  switch (step.value) {
    case 'sign-in':
      return [
        id,
        ...(props.password
          ? ['password' as const]
          : []),
        ...(props.remember
          ? ['remember' as const]
          : []),
      ]
    case 'sign-up':
      return [
        ...(props.askName
          ? ['name' as const]
          : []),
        'email',
        'password',
        ...(props.consent && props.legal?.length
          ? ['consent' as const]
          : []),
      ]
    case 'reset':
      return ['password', 'confirm']
    case 'otp':
      return ['code']
    case 'forgot':
    case 'magic-link':
    case 'sso':
      return ['email']
    default:
      return []
  }
})
const has = (field: AuthField): boolean => fields.value.includes(field)

/** What a step sends: its own fields and those of the `fields` slot. `confirm` is only checked. */
function stepValues(): AuthValues {
  const out: AuthValues = {}
  for (const field of fields.value) {
    if (field === 'email')
      out.email = email.value.trim()
    else if (field !== 'confirm')
      (out as Record<string, unknown>)[field] = values[field]
  }
  for (const [key, value] of Object.entries(values)) {
    if (!KNOWN.has(key))
      out[key] = value
  }
  return out
}

/* ── Checks ── */

const EMAIL = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/
const checks = computed(() => {
  const m = messages.value
  const all: Partial<Record<AuthField, AuthCheck[]>> = {
    email: [
      () => (email.value.trim()
        ? undefined
        : m.emailRequired),
      () => (EMAIL.test(email.value.trim())
        ? undefined
        : m.emailInvalid),
    ],
    username: [
      () => (values.username.trim()
        ? undefined
        : m.usernameRequired),
    ],
    password: step.value === 'sign-in'
      ? [
          () => (values.password ? undefined : m.passwordRequired),
        ]
      : [
          () => (values.password ? undefined : m.passwordRequired),
          () => (values.password.length >= props.passwordMinLength
            ? undefined
            : fill(m.passwordShort)),
        ],
    confirm: [
      () => (values.confirm === values.password
        ? undefined
        : m.confirmMismatch),
    ],
    name: [
      () => (values.name.trim()
        ? undefined
        : m.nameRequired),
    ],
    code: [
      () => (values.code.length >= props.otpLength
        ? undefined
        : fill(m.codeIncomplete)),
    ],
    consent: [
      () => (values.consent ? undefined : m.consentRequired),
    ],
  }
  return Object.fromEntries(fields.value.filter(field => all[field]).map(field => [field, all[field]!]))
})
const validation = useAuthValidation(checks, stepValues)

/* ── Messages from the app ── */

const fieldErrors = shallowRef<Partial<Record<AuthField, string>>>({})
const ownError = shallowRef<string>()
const ownNotice = shallowRef<string>()
const resent = shallowRef(false)
for (const field of KNOWN) {
  // What is typed answers the message; a field the page emptied keeps it.
  watch(() => field === 'email'
    ? email.value
    : values[field], (value) => {
    if (value !== '' && fieldErrors.value[field as AuthField])
      fieldErrors.value = { ...fieldErrors.value, [field]: undefined }
  })
}
const errorCode = computed(() => ownError.value ?? props.error)
const errorText = computed(() => errorCode.value && [
  fill(messages.value.errors[errorCode.value] ?? errorCode.value),
  retryWait.left.value
    ? fill(messages.value.retryIn)
    : '',
].filter(Boolean).join(' '))
const noticeText = computed(() => resent.value
  ? messages.value.resent
  : (ownNotice.value ?? props.notice))

/* ── Busy ── */

const pending = shallowRef(false)
/** The provider that was pressed, while it works or the browser leaves. */
const leaving = shallowRef<string>()
const busy = computed(() => pending.value || !!props.loading || !!leaving.value)
// Back from the provider's page through the back button, the page may come from the cache as it was.
useEventListener(() => (typeof window === 'undefined'
  ? undefined
  : window), 'pageshow', () => {
  leaving.value = undefined
})

/* ── Steps ── */

const titles = computed(() => {
  const m = messages.value
  const otp = { app: m.otpDescriptionApp, email: m.otpDescriptionEmail, sms: m.otpDescriptionSms }[props.otpChannel]
  const all: Record<AuthStep, [string, string]> = {
    'sign-in': [
      props.appName ? m.signInTitleApp : m.signInTitle,
      m.signInDescription,
    ],
    'sign-up': [m.signUpTitle, m.signUpDescription],
    'forgot': [m.forgotTitle, m.forgotDescription],
    'reset': [m.resetTitle, m.resetDescription],
    'otp': [m.otpTitle, otp],
    'magic-link': [m.magicLinkTitle, m.magicLinkDescription],
    'check-email': [m.checkEmailTitle, m.checkEmailDescription],
    'sso': [m.ssoTitle, m.ssoDescription],
  }
  const [title, description] = all[step.value] ?? ['', '']
  return {
    title: fill(title),
    description: fill(description),
  }
})
/** Description with the email set off, as a list of parts. */
const descriptionParts = computed(() => {
  const m = messages.value
  const raw = {
    'otp': { app: m.otpDescriptionApp, email: m.otpDescriptionEmail, sms: m.otpDescriptionSms }[props.otpChannel],
    'check-email': m.checkEmailDescription,
  }[step.value as 'otp' | 'check-email'] ?? ''
  if (!raw.includes('{email}') || !email.value)
    return undefined
  return fill(raw, { email: '\u0000' }).split('\u0000')
})
const MARKS: Partial<Record<AuthStep, string>> = {
  'forgot': 'lock_reset',
  'reset': 'password',
  'otp': 'pin',
  'magic-link': 'link',
  'check-email': 'mark_email_unread',
  'sso': 'key',
}
const mark = computed(() => step.value === 'otp' && props.otpChannel === 'app'
  ? 'phonelink_lock'
  : MARKS[step.value])

const submitLabels = computed(() => {
  const m = messages.value
  const all: Partial<Record<AuthStep, [string, string]>> = {
    'sign-in': [
      props.password ? m.signIn : m.continue,
      m.signingIn,
    ],
    'sign-up': [m.signUp, m.signingUp],
    'forgot': [m.sendResetLink, m.sending],
    'reset': [m.savePassword, m.saving],
    'otp': [m.verify, m.verifying],
    'magic-link': [m.sendLink, m.sending],
    'sso': [m.continue, m.signingIn],
  }
  return all[step.value] ?? [m.continue, m.continue]
})

const canResend = computed(() => step.value === 'check-email' || (step.value === 'otp' && props.otpChannel !== 'app'))
const showProviders = computed(() => providers.value.length > 0 && (step.value === 'sign-in' || step.value === 'sign-up'))
const showLegal = computed(() => (step.value === 'sign-in' || step.value === 'sign-up') && !(step.value === 'sign-up' && props.consent) && (!!slots.legal || !!props.legal?.length))
const tabbed = computed(() => !!props.tabs && props.signUp && (step.value === 'sign-in' || step.value === 'sign-up'))

const live = shallowRef('')
const liveText = computed(() => pending.value ? submitLabels.value[1] : live.value)
const body = useTemplateRef<HTMLElement>('body')
const form = useTemplateRef<InstanceType<typeof MForm>>('form')
/** Where focus goes after the next change of step: the first field, or the title. */
let focusAfter = false

/** Moves to a step. Messages of the step before are gone, and so are passwords and codes. */
function go(next: AuthStep, { focus = true } = {}): void {
  if (props.routes?.[next] && next !== step.value) {
    step.value = next
    return
  }
  ownError.value = undefined
  ownNotice.value = undefined
  resent.value = false
  fieldErrors.value = {}
  values.password = ''
  values.confirm = ''
  values.code = ''
  validation.reset()
  focusAfter = focus
  step.value = next
}
watch(step, (next, before) => {
  if (next === before)
    return
  validation.reset()
  live.value = titles.value.title
  if (canResend.value)
    resendWait.start(props.resendCooldown)
  // Without animations the new step is there after the render; with them, after it came in.
  if (animationDisabled.value)
    nextTick(focusStep)
})
onMounted(() => {
  if (canResend.value)
    resendWait.start(props.resendCooldown)
})

function focusStep(): void {
  const root = body.value
  if (!focusAfter || root?.dataset.step !== step.value)
    return
  focusAfter = false
  const target = root?.querySelector<HTMLElement>('input:not([type=hidden]):not([type=checkbox]):not([hidden]):not([disabled])')
    ?? root?.querySelector<HTMLElement>('[data-mz-auth-title]')
  target?.focus()
}

/** The first field the app said something about takes focus, or the one it emptied. */
async function focusField(field: AuthField | undefined): Promise<void> {
  if (!field)
    return
  await nextTick()
  body.value?.querySelector<HTMLElement>(`[data-mz-auth-field="${field}"] input:not([type=hidden])`)?.focus()
}

/** After `forgot` and `magic-link` a link is on its way; after `reset` the new password can be used. */
function moveOn(from: AuthStep): void {
  if (from === 'forgot' || from === 'magic-link') {
    go('check-email')
  }
  else if (from === 'reset') {
    go('sign-in')
    ownNotice.value = messages.value.resetDone
  }
}

function apply(result: unknown, from: AuthStep): void {
  const outcome = (result && typeof result === 'object'
    ? result
    : {}) as AuthResult
  if (outcome.step)
    go(outcome.step)
  else if (!outcome.error && !outcome.errors)
    moveOn(from)
  if (outcome.notice)
    ownNotice.value = outcome.notice
  if (outcome.retryAfter)
    retryWait.start(outcome.retryAfter)
  if (outcome.error === 'invalid-code' && has('code')) {
    fieldErrors.value = { ...fieldErrors.value, code: messages.value.errors['invalid-code'] }
    values.code = ''
    // Emptied by the page, it is not something to complain about.
    validation.reset()
    focusField('code')
  }
  else if (outcome.error) {
    ownError.value = outcome.error
    if (outcome.error === 'invalid-credentials' && has('password')) {
      values.password = ''
      validation.reset()
      focusField('password')
    }
  }
  if (outcome.errors) {
    fieldErrors.value = {
      ...fieldErrors.value,
      ...outcome.errors,
    }
    focusField(fields.value.find(field => outcome.errors?.[field]))
  }
}

/** Runs a handler of the app, with the page busy until it is done. */
async function run(task: () => unknown, from: AuthStep): Promise<void> {
  ownError.value = undefined
  ownNotice.value = undefined
  resent.value = false
  pending.value = true
  let result: unknown
  try {
    result = await task()
  }
  catch {
    result = { error: 'unknown' }
  }
  finally {
    pending.value = false
  }
  if (step.value === from)
    apply(result, from)
}

function onSubmit(data: AuthValues): Promise<void> | undefined {
  if (busy.value || retryWait.left.value)
    return undefined
  const from = step.value
  return run(() => props.onSubmit?.({ step: from, values: data }), from)
}

function onProvider(provider: AuthProvider, event: MouseEvent): void {
  if (busy.value || provider.disabled) {
    event.preventDefault()
    return
  }
  if (provider.step) {
    event.preventDefault()
    go(provider.step)
    return
  }
  // A link leaves the page; it says so until the browser has gone.
  leaving.value = provider.id
  if (provider.href)
    return
  const from = step.value
  run(() => props.onProvider?.(provider), from).finally(() => {
    leaving.value = undefined
  })
}

async function onResend(): Promise<void> {
  if (busy.value || resendWait.left.value)
    return
  const from = step.value
  await run(() => props.onResend?.({
    step: from,
    values: {
      email: email.value.trim(),
    },
  }), from)
  if (!ownError.value && step.value === from) {
    resent.value = true
    resendWait.start(props.resendCooldown)
  }
}

function onCodeComplete(): void {
  if (props.otpAutoSubmit && !busy.value)
    form.value?.submit()
}

/* ── Links between steps ── */

/** A link of the app when `routes` has the step, else a button that moves there. */
function stepLink(target: AuthStep) {
  const route = props.routes?.[target]
  const link = route === undefined
    ? undefined
    : resolveLink(route)
  return link
    ? { is: link.is, attrs: link.attrs }
    : {
        is: 'button',
        attrs: {
          type: 'button',
          disabled: busy.value || undefined,
          onClick: () => go(target),
        },
      }
}

/** The legal text: the template around `{links}`, and the links joined as the language joins a list. */
const legalParts = computed(() => {
  const links = props.legal ?? []
  const template = step.value === 'sign-up' && props.consent
    ? messages.value.legalConsent
    : messages.value.legalNotice
  const [before = '', after = ''] = fill(template).split('{links}')
  const joined = new Intl.ListFormat(context.locale.value, { type: 'conjunction' }).formatToParts(links.map(link => link.label))
  let index = 0
  const parts: (string | AuthLink)[] = [before]
  for (const part of joined) {
    parts.push(part.type === 'element'
      ? links[index++]!
      : part.value)
  }
  parts.push(after)
  return parts
})
const legalLink = (link: AuthLink) => resolveLink(link.to, link.href) ?? { is: 'span', attrs: {} }

/* ── What is around the form ── */

const hasBrand = computed(() => !!slots.brand || !!props.appName || !!props.logo)
const hasBar = computed(() => !!slots.bar || hasBrand.value || !!slots.actions)
/** In `cover` and `plain` the bar and the footer are in the box: around it is the visual, or the app. */
/** Only a page in a box keeps its bar inside the box; the others have a header across the top. */
const inBox = computed(() => props.layout === 'plain')
const hasVisual = computed(() => props.layout === 'split' || props.layout === 'cover')
/** Over the visual of `cover`, the header takes its scheme, so it can be read on it. */
const barScheme = computed(() => props.layout === 'cover' && hasVisual.value && props.visualScheme !== 'auto'
  ? props.visualScheme
  : undefined)
const level = computed(() => props.layout === 'plain'
  ? 'h2'
  : 'h1')

/** Fields and buttons take the page's size, and wait while it is busy. */
const defaults = computed<ComponentDefaults>(() => ({
  MButton: { size: props.size },
  MTextField: {
    size: props.size,
    ...props.fieldProps,
    readonly: busy.value || undefined,
  },
  MOtpField: {
    size: props.size,
    ...props.otpProps,
    readonly: busy.value || undefined,
  },
  MCheckbox: { size: props.size },
}))

const tabItems = computed(() => [
  { value: 'sign-in', label: messages.value.signInLink, to: props.routes?.['sign-in'] },
  { value: 'sign-up', label: messages.value.signUpLink, to: props.routes?.['sign-up'] },
])
const tabsAreLinks = computed(() => !!props.routes?.['sign-in'] && !!props.routes?.['sign-up'])

/** Sign in and sign up as tabs: the step is the one panel of the selected tab. */
const Tabbed: FunctionalComponent = (_, { slots: inner }) => tabbed.value
  ? [
      h(MTabs, {
        'modelValue': step.value,
        'onUpdate:modelValue': (value: TabValue | undefined) => value !== undefined && go(value as AuthStep, { focus: false }),
        'items': tabItems.value,
        'variant': 'segmented',
        'stretch': true,
        'nav': tabsAreLinks.value,
        'size': props.size,
        'class': ui.value.tabs({
          class: part('tabs'),
        }),
        'ui': tabsUi.value,
      }, tabsAreLinks.value
        ? {}
        : {
            panels: () => h(MTabPanel, { value: step.value }, inner.default),
          }),
      tabsAreLinks.value
        ? inner.default?.()
        : null,
    ]
  : inner.default?.()

/** The buttons of the providers: "Continue with …" in a list, the names alone in a grid. */
const Providers: FunctionalComponent = () => h('div', {
  class: ui.value.providers({
    class: part('providers'),
  }),
}, providers.value.map((provider) => {
  const name = provider.label ?? provider.id
  const isLeaving = leaving.value === provider.id
  return h(MButton, {
    'key': provider.id,
    'variant': props.socialVariant,
    'block': true,
    ...props.providerProps,
    'href': provider.href,
    'loading': isLeaving,
    'disabled': provider.disabled || (busy.value && !isLeaving),
    'aria-label': providerLayout.value === 'grid'
      ? fill(messages.value.continueWith, { provider: name })
      : undefined,
    'class': ui.value.provider({
      class: [
        part('provider'),
        props.providerProps?.class,
      ],
    }),
    'ui': providerUi.value,
    'data-provider': provider.id,
    'onClick': (event: MouseEvent) => onProvider(provider, event),
  }, {
    ...(!isLeaving && {
      leading: () => h(AuthLogo, {
        provider,
        class: ui.value.logo({
          class: part('logo'),
        }),
      }),
    }),
    default: () => providerLayout.value === 'grid'
      ? name
      : fill(isLeaving ? messages.value.redirecting : messages.value.continueWith, { provider: name }),
  })
}))

/** The logo and the name, or the `brand` slot. */
const Brand: FunctionalComponent = () => h('div', {
  class: ui.value.brand({
    class: part('brand'),
  }),
}, slots.brand
  ? slots.brand() as VNodeChild[]
  : [
      props.logo
        ? h('img', {
            src: props.logo,
            alt: props.appName ? '' : 'Logo',
            class: ui.value.brandLogo({
              class: part('brandLogo'),
            }),
          })
        : null,
      props.appName
        ? h('span', {
            class: ui.value.appName({
              class: part('appName'),
            }),
          }, props.appName)
        : null,
    ])

defineExpose({
  /** Moves to a step, as the links do. */
  go,
  /** Sends the form of the step, checks included. */
  submit: () => form.value?.submit(),
})
</script>

<template>
  <div
    v-bind="$attrs"
    :class="ui.root({ class: [part('root'), props.class] })"
    :data-layout="props.layout"
    :data-step="step"
    :aria-busy="busy ? 'true' : undefined"
    :data-mz-motion="motionAttr"
  >
    <MProvider local :defaults="defaults">
      <div :class="ui.frame({ class: part('frame') })">
        <div :class="ui.pane({ class: part('pane') })">
          <MProvider v-if="hasBar && !inBox" local :scheme="barScheme">
            <header :class="ui.bar({ class: part('bar') })">
              <slot name="bar">
                <Brand v-if="hasBrand" />
                <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
                  <slot name="actions" />
                </div>
              </slot>
            </header>
          </MProvider>

          <component :is="props.layout === 'plain' ? 'div' : 'main'" :class="ui.main({ class: part('main') })">
            <div :class="ui.card({ class: [inBox || props.layout === 'card' ? surfaceClass(props) : undefined, part('card')] })">
              <div v-if="hasBar && inBox" :class="ui.bar({ class: part('bar') })">
                <slot name="bar">
                  <Brand v-if="hasBrand" />
                  <div v-if="$slots.actions" :class="ui.actions({ class: part('actions') })">
                    <slot name="actions" />
                  </div>
                </slot>
              </div>

              <Tabbed>
                <Transition
                  :css="!animationDisabled"
                  mode="out-in"
                  enter-active-class="transition-[opacity,translate] motion-200 ease-emphasized-decelerate"
                  enter-from-class="translate-y-1 opacity-0"
                  leave-active-class="transition-opacity motion-100 ease-standard"
                  leave-to-class="opacity-0"
                  @after-enter="focusStep"
                >
                  <div :key="step" ref="body" :data-step="step" :class="ui.body({ class: part('body') })">
                    <!-- Title -->
                    <div :class="ui.header({ class: part('header') })">
                      <slot name="header" :step="step" :title="titles.title" :description="titles.description">
                        <div v-if="mark" :class="ui.mark({ class: part('mark') })" aria-hidden="true">
                          <MIcon :name="mark" :class="ui.markIcon({ class: part('markIcon') })" />
                        </div>
                        <component :is="level" tabindex="-1" data-mz-auth-title :class="ui.title({ class: part('title') })">
                          {{ titles.title }}
                        </component>
                        <p v-if="titles.description" :class="ui.description({ class: part('description') })">
                          <template v-if="descriptionParts">
                            {{ descriptionParts[0] }}<strong :class="ui.email({ class: part('email') })">{{ email }}</strong>{{ descriptionParts[1] }}
                          </template>
                          <template v-else>
                            {{ titles.description }}
                          </template>
                        </p>
                      </slot>
                    </div>

                    <MAlert v-if="noticeText" color="success" :description="noticeText" :ui="noticeUi" />
                    <MAlert v-if="errorText" color="error" :description="errorText" :ui="errorUi" />

                    <!-- Other accounts, above the form -->
                    <template v-if="showProviders && props.providerPosition === 'top'">
                      <Providers />
                      <MDivider :label="messages.or" :ui="dividerUi" />
                    </template>

                    <!-- A link is on its way -->
                    <template v-if="step === 'check-email'">
                      <div :class="ui.links({ class: part('links') })">
                        <span>{{ messages.notReceived }}
                          <button type="button" :class="ui.link({ class: part('link') })" :disabled="busy || resendWait.left.value > 0 || undefined" @click="onResend">
                            {{ resendWait.left.value ? fill(messages.resendIn, { seconds: String(resendWait.left.value) }) : messages.resend }}
                          </button>
                        </span>
                      </div>
                    </template>

                    <MForm
                      v-else
                      ref="form"
                      :regle="validation.form"
                      :class="ui.form({ class: part('form') })"
                      :ui="formUi"
                      @submit="onSubmit"
                    >
                      <template #default="{ pending: sending }">
                        <!-- For password managers: whose password this is. -->
                        <input v-if="step === 'reset' && email" type="email" name="username" autocomplete="username" :value="email" hidden readonly tabindex="-1">

                        <MFormField v-if="has('name')" :field="validation.field('name')" :error="fieldErrors.name" data-mz-auth-field="name" :ui="fieldUi">
                          <MTextField v-model="values.name" :label="messages.name" name="name" autocomplete="name" :ui="inputUi" />
                        </MFormField>
                        <MFormField v-if="has('email')" :field="validation.field('email')" :error="fieldErrors.email" data-mz-auth-field="email" :ui="fieldUi">
                          <MTextField
                            v-model.trim="email"
                            type="email"
                            :label="step === 'sso' ? messages.workEmail : messages.email"
                            :placeholder="messages.emailPlaceholder || undefined"
                            name="email"
                            :autocomplete="step === 'sso' ? 'email' : 'username'"
                            autocapitalize="off"
                            spellcheck="false"
                            :ui="inputUi"
                          />
                        </MFormField>
                        <MFormField v-if="has('username')" :field="validation.field('username')" :error="fieldErrors.username" data-mz-auth-field="username" :ui="fieldUi">
                          <MTextField v-model.trim="values.username" :label="messages.username" name="username" autocomplete="username" autocapitalize="off" spellcheck="false" :ui="inputUi" />
                        </MFormField>
                        <MFormField v-if="has('password')" :field="validation.field('password')" :error="fieldErrors.password" data-mz-auth-field="password" :ui="fieldUi">
                          <MTextField
                            v-model="values.password"
                            type="password"
                            :label="step === 'reset' ? messages.newPassword : messages.password"
                            :description="step === 'sign-in' ? undefined : fill(messages.passwordHint)"
                            name="password"
                            :autocomplete="step === 'sign-in' ? 'current-password' : 'new-password'"
                            :minlength="step === 'sign-in' ? undefined : props.passwordMinLength"
                            :ui="inputUi"
                          />
                        </MFormField>
                        <MFormField v-if="has('confirm')" :field="validation.field('confirm')" :error="fieldErrors.confirm" data-mz-auth-field="confirm" :ui="fieldUi">
                          <MTextField v-model="values.confirm" type="password" :label="messages.confirmPassword" name="confirm" autocomplete="new-password" :ui="inputUi" />
                        </MFormField>
                        <MFormField v-if="has('code')" :field="validation.field('code')" :error="fieldErrors.code" data-mz-auth-field="code" :ui="fieldUi">
                          <MOtpField v-model="values.code" :length="props.otpLength" :aria-label="messages.code" name="code" :ui="codeUi" @complete="onCodeComplete" />
                        </MFormField>

                        <slot name="fields" :step="step" :values="values" />

                        <div v-if="step === 'sign-in' && (props.remember || (props.password && props.forgotPassword))" :class="ui.row({ class: part('row') })">
                          <MCheckbox v-if="props.remember" v-model="values.remember" :label="messages.remember" name="remember" :ui="checkboxUi" />
                          <component
                            :is="stepLink('forgot').is"
                            v-if="props.password && props.forgotPassword"
                            v-bind="stepLink('forgot').attrs"
                            :class="[ui.link({ class: part('link') }), ui.forgotLink({ class: part('forgotLink') })]"
                          >
                            {{ messages.forgotPassword }}
                          </component>
                        </div>

                        <MFormField v-if="has('consent')" :field="validation.field('consent')" :error="fieldErrors.consent" data-mz-auth-field="consent" :ui="fieldUi">
                          <MCheckbox v-model="values.consent" name="consent" :ui="checkboxUi">
                            <span :class="ui.consent({ class: part('consent') })">
                              <template v-for="(piece, index) in legalParts" :key="index">
                                <template v-if="typeof piece === 'string'">{{ piece }}</template>
                                <component :is="legalLink(piece).is" v-else v-bind="legalLink(piece).attrs" target="_blank" :class="ui.legalLink({ class: part('legalLink') })">{{ piece.label }}</component>
                              </template>
                            </span>
                          </MCheckbox>
                        </MFormField>

                        <MButton v-bind="props.buttonProps" type="submit" block :ui="submitUi" :loading="props.loading || undefined" :disabled="retryWait.left.value > 0 || undefined">
                          {{ sending ? submitLabels[1] : submitLabels[0] }}
                        </MButton>

                        <MButton v-if="step === 'sign-in' && props.magicLink" variant="outlined" block icon="link" :disabled="busy || undefined" :ui="magicUi" @click="go('magic-link')">
                          {{ messages.useMagicLink }}
                        </MButton>
                      </template>
                    </MForm>

                    <!-- Other accounts, below the form -->
                    <template v-if="showProviders && props.providerPosition === 'bottom'">
                      <MDivider :label="messages.or" :ui="dividerUi" />
                      <Providers />
                    </template>

                    <!-- Ways to other steps -->
                    <div :class="ui.links({ class: part('links') })">
                      <span v-if="step === 'otp' && canResend">{{ messages.notReceived }}
                        <button type="button" :class="ui.link({ class: part('link') })" :disabled="busy || resendWait.left.value > 0 || undefined" @click="onResend">
                          {{ resendWait.left.value ? fill(messages.resendIn, { seconds: String(resendWait.left.value) }) : messages.resend }}
                        </button>
                      </span>
                      <span v-if="step === 'sign-in' && props.signUp && !tabbed">{{ messages.noAccount }}
                        <component :is="stepLink('sign-up').is" v-bind="stepLink('sign-up').attrs" :class="ui.link({ class: part('link') })">{{ messages.signUpLink }}</component>
                      </span>
                      <span v-if="step === 'sign-up' && !tabbed">{{ messages.haveAccount }}
                        <component :is="stepLink('sign-in').is" v-bind="stepLink('sign-in').attrs" :class="ui.link({ class: part('link') })">{{ messages.signInLink }}</component>
                      </span>
                      <span v-if="step !== 'sign-in' && step !== 'sign-up'">
                        <component :is="stepLink('sign-in').is" v-bind="stepLink('sign-in').attrs" :class="[ui.link({ class: part('link') }), ui.backLink({ class: part('backLink') })]">
                          <MIcon name="arrow_back" :class="ui.backIcon({ class: part('backIcon') })" />{{ messages.backToSignIn }}
                        </component>
                      </span>
                    </div>

                    <p v-if="showLegal" :class="ui.legal({ class: part('legal') })">
                      <slot name="legal">
                        <template v-for="(piece, index) in legalParts" :key="index">
                          <template v-if="typeof piece === 'string'">
                            {{ piece }}
                          </template>
                          <component :is="legalLink(piece).is" v-else v-bind="legalLink(piece).attrs" :class="ui.legalLink({ class: part('legalLink') })">
                            {{ piece.label }}
                          </component>
                        </template>
                      </slot>
                    </p>
                  </div>
                </Transition>
              </Tabbed>

              <div v-if="inBox && $slots.footer" :class="ui.footer({ class: part('footer') })">
                <slot name="footer" />
              </div>
            </div>
          </component>

          <MProvider v-if="!inBox && $slots.footer" local :scheme="barScheme">
            <footer :class="ui.footer({ class: part('footer') })">
              <slot name="footer" />
            </footer>
          </MProvider>
        </div>

        <MProvider v-if="hasVisual" local :scheme="props.visualScheme === 'auto' ? undefined : props.visualScheme">
          <div :class="ui.visual({ class: part('visual') })">
            <slot name="visual">
              <div :class="ui.art({ class: part('art') })" />
            </slot>
            <div v-if="$slots.aside" :class="ui.aside({ class: part('aside') })">
              <slot name="aside" />
            </div>
          </div>
        </MProvider>
      </div>
    </MProvider>

    <div :class="ui.live({ class: part('live') })" role="status">
      {{ liveText }}
    </div>
  </div>
</template>
