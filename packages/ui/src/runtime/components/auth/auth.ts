import type { ResolvedScheme } from '../../config'
import type { SurfaceProps } from '../../utils/surface'
import type { ClassValue } from '../../utils/tv'
import type { PrefixedSlots } from '../../utils/ui'
import type { AlertSlots } from '../alert/alert'
import type { ButtonProps, ButtonSlots, ButtonVariant } from '../button/button'
import type { ChoiceSlots } from '../choice/choice'
import type { DividerSlots } from '../divider/divider'
import type { FieldSlots } from '../field/field'
import type { FormFieldSlots, FormSlots } from '../form/form'
import type { OtpFieldProps, OtpFieldSlots } from '../otp-field/otp-field'
import type { TabsSlots } from '../tabs/tabs'
import type { TextFieldProps } from '../text-field/text-field'
import type { AuthLogoArt } from './logos'

/** What can be given to the text fields of an auth page. What a field is for is the page's. */
export type AuthFieldProps = Partial<Omit<TextFieldProps, 'label' | 'name' | 'type' | 'readonly' | 'error' | 'invalid'>>
/** What can be given to the code field of an auth page. */
export type AuthOtpProps = Partial<Omit<OtpFieldProps, 'length' | 'name' | 'readonly'>>
/** What can be given to the buttons of an auth page. What they do is the page's. */
export type AuthButtonProps = Partial<Omit<ButtonProps, 'type' | 'to' | 'href' | 'as' | 'loading' | 'disabled'>>

/**
 * The screens of the page. `otp` is a code from an app, an email or a text (two-factor, or
 * a code instead of a password). `check-email` says a link was sent. `sso` asks for a work
 * email to find the company's sign-in page.
 */
export type AuthStep = 'sign-in' | 'sign-up' | 'forgot' | 'reset' | 'otp' | 'magic-link' | 'check-email' | 'sso'

/** `card` is a box in the middle of the page, `split` the form beside a `visual`, `cover` a box over a `visual` that fills the page, `plain` the form alone, for a dialog or a layout of the app's. */
export type AuthLayout = 'card' | 'split' | 'cover' | 'plain'
export type AuthSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
/** `list` is a button a row, "Continue with Google"; `grid` their names beside each other; `auto` a list up to three. */
export type AuthProviderLayout = 'auto' | 'list' | 'grid'
/** Where the code of the `otp` step comes from. It decides the text, and whether it can be sent again. */
export type AuthOtpChannel = 'app' | 'email' | 'sms'
/** What someone signs in with. */
export type AuthIdentifier = 'email' | 'username'

/** The fields of the steps. */
export type AuthField = 'email' | 'username' | 'password' | 'confirm' | 'name' | 'code' | 'remember' | 'consent'

/** What was filled in. Only the fields of the step that was sent are given, and those of the `fields` slot. */
export interface AuthValues {
  email?: string
  username?: string
  password?: string
  name?: string
  code?: string
  remember?: boolean
  consent?: boolean
  [key: string]: unknown
}

/** What `@submit` receives. */
export interface AuthSubmit {
  step: AuthStep
  values: AuthValues
}

/**
 * What a handler may return to move the page on. Everything is optional: returning nothing
 * leaves the step as it is, except after `forgot` and `magic-link`, which go to `check-email`,
 * and `reset`, which goes back to `sign-in` with `messages.resetDone`.
 */
export interface AuthResult {
  /** The next step, such as `otp` after a password when the account has two-factor on. */
  step?: AuthStep
  /** A message above the form. A key of `messages.errors` (`invalid-credentials`, `rate-limited`, `locked` …) is replaced by its text. */
  error?: string
  /** Messages on fields, such as `{ email: 'This email is taken.' }`. The first of them gets focus. */
  errors?: Partial<Record<AuthField, string>>
  /** A message of success above the form, such as after a new password. */
  notice?: string
  /** Seconds until it can be sent again. The button waits and `{seconds}` in the message counts down. */
  retryAfter?: number
}

/** One way to sign in with another account. */
export interface AuthProvider {
  /** `google`, `github`, `apple` … for one of ours, or a name of the app's own. */
  id: string
  /** Its name, as in "Continue with {label}". Ours have one. */
  label?: string
  /** A logo: the name of one of ours (`'github'`), an SVG as markup (`'<svg …>…</svg>'`, as icones.js.org copies it), or as `{ viewBox, body }`. Drawn as it is given, so only the app's own. */
  logo?: string | AuthLogoArt
  /** A picture by address, in place of a logo. */
  src?: string
  /** A Material Symbols icon, in place of a logo. */
  icon?: string
  /** Makes it a link, such as the address that starts OAuth. It then works before the page is hydrated. */
  href?: string
  /** A step to open instead, such as `sso` for the built-in `sso` provider. */
  step?: AuthStep
  disabled?: boolean
}

/** A link of the legal text: the terms, the privacy policy. */
export interface AuthLink {
  label: string
  href?: string
  /** A route of the app. */
  to?: string | object
}

/** Every text of the page, in English by default. `{app}`, `{email}`, `{provider}`, `{seconds}`, `{length}`, `{min}` and `{links}` are filled in. */
export interface AuthMessages {
  signInTitle: string
  /** With `appName`. */
  signInTitleApp: string
  signInDescription: string
  signUpTitle: string
  signUpDescription: string
  forgotTitle: string
  forgotDescription: string
  resetTitle: string
  resetDescription: string
  otpTitle: string
  otpDescriptionApp: string
  otpDescriptionEmail: string
  otpDescriptionSms: string
  magicLinkTitle: string
  magicLinkDescription: string
  checkEmailTitle: string
  checkEmailDescription: string
  ssoTitle: string
  ssoDescription: string

  email: string
  workEmail: string
  username: string
  password: string
  newPassword: string
  confirmPassword: string
  name: string
  code: string
  emailPlaceholder: string
  passwordHint: string
  remember: string

  signIn: string
  signingIn: string
  continue: string
  signUp: string
  signingUp: string
  sendResetLink: string
  sendLink: string
  sending: string
  savePassword: string
  saving: string
  verify: string
  verifying: string
  continueWith: string
  redirecting: string

  forgotPassword: string
  noAccount: string
  signUpLink: string
  haveAccount: string
  signInLink: string
  backToSignIn: string
  useMagicLink: string
  usePassword: string
  or: string
  resend: string
  resendIn: string
  resent: string
  notReceived: string
  legalNotice: string
  legalConsent: string
  resetDone: string
  /** After an `AuthResult` with `retryAfter`, behind its message. */
  retryIn: string

  emailRequired: string
  emailInvalid: string
  usernameRequired: string
  passwordRequired: string
  passwordShort: string
  confirmMismatch: string
  nameRequired: string
  codeIncomplete: string
  consentRequired: string

  /** Texts for the codes a handler can return as `error`. */
  errors: Record<string, string>
}

/** Named parts that accept extra classes through the `ui` prop. */
export type AuthSlots = {
  root?: string
  /** The box of the layout inside the root: a grid in `split`. */
  frame?: string
  /** What `visual` is in: a panel beside the form, or the background. */
  visual?: string
  /** The picture of the visual when the `visual` slot is not used. */
  art?: string
  /** Text over the visual, from the `aside` slot. */
  aside?: string
  /** The side of the form. */
  pane?: string
  /** The header at the top: brand and actions. `align` does not move it. */
  bar?: string
  /** The logo and the name of the app, or the `brand` slot. */
  brand?: string
  /** The picture of `logo`. */
  brandLogo?: string
  /** The name of the app beside the logo. */
  appName?: string
  /** The actions at the end of the header. */
  actions?: string
  /** What holds the form in the middle of the pane. */
  main?: string
  /** The box of `card` and `cover`; the column of the others. */
  card?: string
  /** Everything of one step, which changes with it. */
  body?: string
  /** The mark, the title and the description of a step. */
  header?: string
  /** A round mark above the title, as of `check-email`. */
  mark?: string
  /** The icon in the mark. */
  markIcon?: string
  title?: string
  description?: string
  /** The address in the description of `check-email`. */
  email?: string
  /** Sign in and sign up as tabs. Their other parts come under `tabs…`, such as `tabsLabel`. */
  tabs?: string
  /** The buttons of the providers. */
  providers?: string
  /** One provider's button. Its other parts come under `provider…`, such as `providerLabel`. */
  provider?: string
  /** The logo in a provider's button. */
  logo?: string
  /** The form of a step. The form's other parts come under `form…`. */
  form?: string
  /** "Remember me" and "Forgot password?". */
  row?: string
  /** The links below the form. */
  links?: string
  /** One link between steps. */
  link?: string
  /** "Forgot password?", after `link`. */
  forgotLink?: string
  /** "Back to sign in", after `link`. */
  backLink?: string
  /** The arrow of "Back to sign in". */
  backIcon?: string
  /** The text of the consent checkbox. */
  consent?: string
  /** The legal text. */
  legal?: string
  /** A link in the legal text and in the consent. */
  legalLink?: string
  /** Below everything. */
  footer?: string
  /** What is announced to screen readers. */
  live?: string
}
& PrefixedSlots<'tabs', TabsSlots>
& PrefixedSlots<'provider', ButtonSlots>
& PrefixedSlots<'form', FormSlots>
& PrefixedSlots<'field', FormFieldSlots>
& PrefixedSlots<'input', FieldSlots>
& PrefixedSlots<'code', OtpFieldSlots>
& PrefixedSlots<'checkbox', ChoiceSlots>
& PrefixedSlots<'submit', ButtonSlots>
& PrefixedSlots<'magic', ButtonSlots>
& PrefixedSlots<'divider', DividerSlots>
& PrefixedSlots<'notice', AlertSlots>
& PrefixedSlots<'error', AlertSlots>

export interface AuthProps extends SurfaceProps {
  /** Where to start; `v-model:step` follows it. @default 'sign-in' */
  step?: AuthStep
  /** @default 'card' */
  layout?: AuthLayout
  /** With `split`: the side of the visual. @default 'end' */
  visualSide?: 'start' | 'end'
  /** The colour scheme of the visual and what is over it. `auto` follows the page. @default 'dark' */
  visualScheme?: ResolvedScheme | 'auto'
  /** Fields and buttons: `xs` 28px, `sm` 36px, `md` 42px, `lg` 48px, `xl` 56px tall. The title grows with them. @default 'md' */
  size?: AuthSize
  /** The title and the links at the start, or in the middle. @default 'start' */
  align?: 'start' | 'center'
  /** The name of the app, in the titles and the brand. */
  appName?: string
  /** A picture for the brand, by address. The `brand` slot replaces both. */
  logo?: string
  /** Other accounts to sign in with: names of ours (`google`, `github`, `apple`, `microsoft`, `gitlab`, `bitbucket`, `atlassian`, `slack`, `discord`, `x`, `facebook`, `linkedin`, `twitch`, `figma`, `notion`, `okta`, `auth0`, `zoom`, `sso`, `passkey`), or providers of the app's own. */
  providers?: (string | AuthProvider)[]
  /** @default 'auto' */
  providerLayout?: AuthProviderLayout
  /** Providers above the form or below it. @default 'top' */
  providerPosition?: 'top' | 'bottom'
  /** What someone signs in with. @default 'email' */
  identifier?: AuthIdentifier
  /** Signing in takes a password. Without it the sign-in step asks only for the email ("Continue"), as with a code or a link. @default true */
  password?: boolean
  /** Accounts can be made here: the link to `sign-up`. @default true */
  signUp?: boolean
  /** The link to `forgot`. @default true */
  forgotPassword?: boolean
  /** A button to sign in with a link by email, which opens `magic-link`. */
  magicLink?: boolean
  /** A "Remember me" checkbox when signing in. */
  remember?: boolean
  /** Signing up asks for a name. */
  askName?: boolean
  /** Sign in and sign up as two tabs above the form. */
  tabs?: boolean
  /** Characters a new password needs at least. @default 8 */
  passwordMinLength?: number
  /** Characters of the code. @default 6 */
  otpLength?: number
  /** Where the code comes from. `email` and `sms` can send it again. @default 'app' */
  otpChannel?: AuthOtpChannel
  /** Send the code once it is complete. @default true */
  otpAutoSubmit?: boolean
  /** Seconds before a code or link can be sent again. @default 30 */
  resendCooldown?: number
  /** Links of the legal text below the form: the terms, the privacy policy. */
  legal?: AuthLink[]
  /** Signing up needs a checkbox for `legal`, in place of the text. */
  consent?: boolean
  /** Addresses or routes for steps, which are then links between pages and not buttons: `{ 'sign-up': '/sign-up' }`. */
  routes?: Partial<Record<AuthStep, string | object>>
  /** The page is busy, such as while the app finishes a sign-in with a provider. Nothing can be sent. */
  loading?: boolean
  /** A message above the form, set by the app. A key of `messages.errors` is replaced by its text. */
  error?: string
  /** A message of success above the form, set by the app. */
  notice?: string
  /** Props of every text field of the page, such as `{ variant: 'filled', radius: 'lg' }`. Fields in the `fields` slot get them too. What a field is for (its label, name, type) stays the page's. */
  fieldProps?: AuthFieldProps
  /** Props of the code field, such as `{ variant: 'outlined' }`. */
  otpProps?: AuthOtpProps
  /** Props of the main button of each step, such as `{ color: 'tertiary', radius: 'md' }`. */
  buttonProps?: AuthButtonProps
  /** Look of the buttons of the providers (Google, GitHub, …). `providerProps.variant` wins over it. @default 'outlined' */
  socialVariant?: ButtonVariant
  /** Props of the buttons of the providers, such as `{ color: 'secondary' }`. */
  providerProps?: AuthButtonProps
  /** Texts, over the English ones. */
  messages?: Partial<AuthMessages>
  /**
   * Called with the step and its values once they are valid. While a promise it returns runs, the page is busy.
   * It may return an `AuthResult` with the next step or a message. Bind it as `@submit`.
   */
  // A prop and not an event, so the page can wait for it, as `MForm` does.
  onSubmit?: (submit: AuthSubmit) => unknown
  /** Called when a provider without `href` or `step` is pressed. It may return a promise and an `AuthResult`. Bind it as `@provider`. */
  onProvider?: (provider: AuthProvider) => unknown
  /** Called to send the code or the link again. Bind it as `@resend`. */
  onResend?: (submit: AuthSubmit) => unknown
  /** Turn animations off (or back on with `false`) for this component and everything in it. Inherits from the provider. */
  disableAnimation?: boolean
  /** Extra classes for the root. Merged over the theme's classes, so a conflicting class wins. */
  class?: ClassValue
  /** Extra classes per part. */
  ui?: AuthSlots
}

/** The English texts. Give `messages` to change any of them. */
export const AUTH_MESSAGES: AuthMessages = {
  signInTitle: 'Sign in',
  signInTitleApp: 'Sign in to {app}',
  signInDescription: 'Welcome back.',
  signUpTitle: 'Create your account',
  signUpDescription: '',
  forgotTitle: 'Reset your password',
  forgotDescription: 'Enter the email of your account and we will send you a link to choose a new password.',
  resetTitle: 'Choose a new password',
  resetDescription: '',
  otpTitle: 'Enter the code',
  otpDescriptionApp: 'Open your authenticator app and enter the {length}-digit code it shows.',
  otpDescriptionEmail: 'We sent a {length}-digit code to {email}.',
  otpDescriptionSms: 'We sent a {length}-digit code to your phone.',
  magicLinkTitle: 'Sign in with a link',
  magicLinkDescription: 'We will email you a link that signs you in, without a password.',
  checkEmailTitle: 'Check your email',
  checkEmailDescription: 'We sent a link to {email}. Open it on this device to go on.',
  ssoTitle: 'Single sign-on',
  ssoDescription: 'Enter your work email and we will take you to the sign-in page of your company.',

  email: 'Email',
  workEmail: 'Work email',
  username: 'Username',
  password: 'Password',
  newPassword: 'New password',
  confirmPassword: 'Confirm password',
  name: 'Name',
  code: 'Code',
  emailPlaceholder: 'you@example.com',
  passwordHint: '{min} characters or more.',
  remember: 'Remember me',

  signIn: 'Sign in',
  signingIn: 'Signing in…',
  continue: 'Continue',
  signUp: 'Create account',
  signingUp: 'Creating your account…',
  sendResetLink: 'Send reset link',
  sendLink: 'Send link',
  sending: 'Sending…',
  savePassword: 'Save password',
  saving: 'Saving…',
  verify: 'Verify',
  verifying: 'Verifying…',
  continueWith: 'Continue with {provider}',
  redirecting: 'Taking you to {provider}…',

  forgotPassword: 'Forgot password?',
  noAccount: 'No account yet?',
  signUpLink: 'Sign up',
  haveAccount: 'Already have an account?',
  signInLink: 'Sign in',
  backToSignIn: 'Back to sign in',
  useMagicLink: 'Email me a sign-in link',
  usePassword: 'Sign in with a password',
  or: 'or',
  resend: 'Send again',
  resendIn: 'Send again in {seconds}s',
  resent: 'Sent again.',
  notReceived: 'Nothing arrived?',
  legalNotice: 'By continuing, you agree to the {links}.',
  legalConsent: 'I agree to the {links}.',
  resetDone: 'Your password has been changed. Sign in with the new one.',
  retryIn: 'Try again in {seconds}s.',

  emailRequired: 'Enter your email.',
  emailInvalid: 'Enter an email address, such as name@example.com.',
  usernameRequired: 'Enter your username.',
  passwordRequired: 'Enter your password.',
  passwordShort: 'Use {min} characters or more.',
  confirmMismatch: 'The passwords are not the same.',
  nameRequired: 'Enter your name.',
  codeIncomplete: 'Enter all {length} characters of the code.',
  consentRequired: 'Accept the terms to go on.',

  errors: {
    'invalid-credentials': 'The email or the password is not right.',
    'invalid-code': 'That code is not right, or it has expired.',
    'rate-limited': 'Too many attempts.',
    'locked': 'This account is locked. Reset your password, or contact support.',
    'expired': 'This link has expired. Ask for a new one.',
    'exists': 'There is already an account with this email. Sign in instead.',
    'not-found': 'There is no account with this email.',
    'sso-unknown': 'There is no single sign-on for this domain.',
    'network': 'The server cannot be reached. Check your connection and try again.',
    'unknown': 'Something went wrong. Try again.',
  },
}
