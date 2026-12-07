<template>
  <DocsPage
    title="Auth"
    description="A whole page to get in: sign in, sign up, codes, links and new passwords, with other accounts and every state."
    component="MAuth"
  >
    <DocsPlayground
      component="MAuth"
      :initial="{ appName: 'Acme', providers: ['google', 'github'], layout: 'card', class: 'h-[44rem] min-h-0 rounded-xl border border-outline-variant overflow-hidden' }"
      :hide="['routes', 'legal', 'messages', 'step', 'email', 'onSubmit', 'onProvider', 'onResend']"
    />

    <p>
      One component is the page, and <code>v-model:step</code> is which of its screens is shown. The page checks what is typed and calls <code>@submit</code> with the step and its values; what the handler returns moves it on: <code>{ step: 'otp' }</code> after a password when the account has two-factor on, <code>{ error: 'invalid-credentials' }</code>, or nothing. While its promise runs, the page is busy. Try the password <code>wrong</code>, the email <code>locked@example.com</code>, and the code <code>123456</code>.
    </p>
    <DocsDemo name="auth/Card" />
    <p>
      Every layout on a page of its own: <NuxtLink to="/examples/auth?layout=card">card</NuxtLink>, <NuxtLink to="/examples/auth?layout=split">split</NuxtLink>, <NuxtLink to="/examples/auth?layout=cover">cover</NuxtLink>.
    </p>

    <DocsSection title="Steps and states">
      <p>
        <code>sign-in</code>, <code>sign-up</code>, <code>forgot</code> (a link to a new password), <code>reset</code> (the new password, from that link), <code>otp</code> (a code from an app, an email or a text), <code>magic-link</code>, <code>check-email</code> and <code>sso</code>. The links between them are buttons, or links of the app with <code>routes</code>, for an app with a page per step. After <code>forgot</code> and <code>magic-link</code> the page goes to <code>check-email</code> by itself, and after <code>reset</code> back to <code>sign-in</code> with a notice.
      </p>
      <p>
        Errors are codes or text: <code>invalid-credentials</code>, <code>invalid-code</code>, <code>rate-limited</code>, <code>locked</code>, <code>expired</code>, <code>exists</code>, <code>not-found</code>, <code>sso-unknown</code>, <code>network</code> and <code>unknown</code> have texts in <code>messages.errors</code>. A wrong password is emptied and gets focus, a wrong code is a message on the code. <code>retryAfter</code> makes the button wait and counts down. <code>loading</code> is busy without a handler, such as while the app finishes a sign-in with a provider.
      </p>
      <DocsDemo name="auth/Steps" />
    </DocsSection>

    <DocsSection title="Beside a visual">
      <p>
        <code>split</code> puts the form beside the <code>visual</code> slot, which takes anything: a picture, a gradient, a canvas or a shader. It fills a box of its own behind the <code>aside</code> slot and never reaches the form. The visual is dark by default (<code>visual-scheme</code>), and under 56rem it leaves the page to the form. Without the slot it is a gradient of the theme's colours. Many providers are a grid of their names.
      </p>
      <DocsDemo name="auth/Split" />
      <p>
        A canvas drawn every frame, on the start side. It starts after mounting and stands still for those who asked for less motion.
      </p>
      <DocsDemo name="auth/Canvas" />
    </DocsSection>

    <DocsSection title="Over a visual">
      <p>
        <code>cover</code> lays the visual over the whole page and the box over it. The brand and the footer are then in the box, as nothing can be read on an unknown picture. <code>align="center"</code> centres the title and the links.
      </p>
      <DocsDemo name="auth/Cover" />
    </DocsSection>

    <DocsSection title="Tabs, links and SSO">
      <p>
        <code>tabs</code> makes sign in and sign up two tabs. <code>magic-link</code> adds a way in without a password, <code>provider-position="bottom"</code> puts the providers below the form, and the <code>sso</code> provider opens a step for a work email.
      </p>
      <DocsDemo name="auth/Tabs" />
    </DocsSection>

    <DocsSection title="Without a password">
      <p>
        With <code>:password="false"</code> the first step asks for the email only. Return <code>{ step: 'otp' }</code> with <code>otp-channel="email"</code> for a code, or let it go to <code>check-email</code> for a link. Codes from an email or a text can be sent again with <code>@resend</code>, after <code>resend-cooldown</code> seconds. The <code>passkey</code> provider calls <code>@provider</code>, where the app asks the browser for one.
      </p>
      <DocsDemo name="auth/Passwordless" />
    </DocsSection>

    <DocsSection title="In a dialog">
      <p>
        <code>plain</code> is the form alone, for a dialog or a layout of the app's. Its title is then an <code>h2</code>. The <code>header</code> slot replaces the title and description of every step.
      </p>
      <DocsDemo name="auth/Dialog" />
    </DocsSection>

    <DocsSection title="Providers">
      <p>
        The logos are the real ones, from Gil Barbara's SVG Logos (CC0), as Iconify serves them: <code>google</code>, <code>apple</code>, <code>microsoft</code>, <code>github</code>, <code>gitlab</code>, <code>bitbucket</code>, <code>atlassian</code>, <code>slack</code>, <code>discord</code>, <code>x</code>, <code>facebook</code>, <code>linkedin</code>, <code>twitch</code>, <code>figma</code>, <code>notion</code>, <code>okta</code>, <code>auth0</code> and <code>zoom</code>. Those in one colour (Apple, GitHub, X, Okta, Auth0) are drawn in the text's colour, so they are white on a dark page. <code>sso</code> and <code>passkey</code> have an icon.
      </p>
      <p>
        <code>providers</code> takes names and objects, mixed. An object with the <code>id</code> of one of ours changes only what it gives, such as its <code>label</code> or <code>href</code>. A provider of the app's own is <code>{ id, label }</code> with a <code>logo</code>: an SVG as markup, as icones.js.org copies it, or <code>{ viewBox, body }</code>. A picture (<code>src</code>) or an <code>icon</code> works too. With <code>href</code> it is a link, such as the address that starts OAuth, which works before the page is hydrated. Without it, <code>@provider</code> is called and the button says where it goes until the promise is done.
      </p>
      <DocsDemo name="auth/Providers" />
      <p>
        <code>social-variant</code> picks the look of the provider buttons, as <code>MButton</code>'s <code>variant</code>: <code>outlined</code> by default, or <code>tonal</code>, <code>filled</code>, <code>elevated</code> and <code>text</code>.
      </p>
      <DocsDemo name="auth/SocialVariant" />
    </DocsSection>

    <DocsSection title="Fields and buttons">
      <p>
        <code>field-props</code> goes to every text field, also the ones in the <code>fields</code> slot, <code>otp-props</code> to the code field, <code>button-props</code> to the main button of a step and <code>provider-props</code> to the buttons of the providers. What they are for (label, name, type, loading) stays the page's.
      </p>
      <DocsDemo name="auth/Look" />
    </DocsSection>

    <DocsSection title="The header">
      <p>
        The brand and the <code>actions</code> slot are a header across the top of the page, and over the visual of <code>cover</code> in its colours. <code>align="center"</code> centres the form, never the header. The <code>bar</code> slot replaces all of it, for a back button or a menu of your own.
      </p>
    </DocsSection>

    <DocsSection title="Your own texts and fields">
      <p>
        <code>messages</code> has every text, over the English ones; <code>{app}</code>, <code>{email}</code>, <code>{provider}</code>, <code>{seconds}</code>, <code>{length}</code>, <code>{min}</code> and <code>{links}</code> are filled in. The legal links are joined as the provider's <code>locale</code> joins a list. With <code>consent</code> signing up needs a checkbox for them instead. The <code>fields</code> slot adds fields of your own before the button; bind them to its <code>values</code> and they are sent with the rest.
      </p>
      <DocsDemo name="auth/Messages" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part, also those of the components inside under their names: <code>provider</code> are the buttons of the other accounts and <code>providerLabel</code> their text, <code>field</code> and <code>input</code> the form fields and their text fields (<code>inputLabel</code>, <code>inputContainer</code>), <code>code</code> the one-time code, <code>checkbox</code>, <code>submit</code> and <code>magic</code> the buttons, <code>divider</code> the line with “or”, <code>notice</code> and <code>error</code> the alerts, <code>tabs</code> the tabs between signing in and up. The links are <code>link</code>, with <code>forgotLink</code> and <code>backLink</code> for those two.
      </p>
      <DocsDemo name="auth/Styling" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        The fields have the <code>autocomplete</code> that password managers and phones need: <code>username</code>, <code>current-password</code>, <code>new-password</code> and <code>one-time-code</code>; a new password has a hidden <code>username</code> beside it, so a manager knows whose it is. After a step changes, focus goes to its first field, or to its title when it has none, and a live region says the title, and "Signing in…" while the page is busy. Errors are alerts; messages on fields are tied to them. A message from the app goes to the first field it names.
      </p>
    </DocsSection>

    <DocsApi component="MAuth" />
  </DocsPage>
</template>
