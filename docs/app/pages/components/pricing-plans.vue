<script setup lang="ts">
import { plans } from '../../demos/pricing/data'
</script>

<template>
  <DocsPage
    title="Pricing plans"
    description="The plans of a pricing page: prices per period with a switch, a recommended plan, lists of what each has, and a usage slider, in five looks."
    component="MPricingPlans"
  >
    <DocsPlayground
      component="MPricingPlans"
      :initial="{ plans, class: 'w-full' }"
      :hide="['plans', 'periods', 'meter', 'usage', 'messages', 'period']"
    />

    <p>
      Plans are data: a name, a price, a button and a list. A plan with one <code>price</code> costs that monthly and 20% less yearly; the switch of periods changes every price at once, and a note below says what a year costs. <code>v-model:period</code> is the period, so the comparison table further down the page can show the same prices. Prices are written by <code>Intl.NumberFormat</code> in the provider's <code>locale</code>, never the browser's, so the server and the browser agree. The whole page: <NuxtLink to="/examples/pricing">an example</NuxtLink>.
    </p>
    <DocsDemo name="pricing-plans/Basic" />

    <DocsSection title="Looks">
      <p>
        <code>look</code> is the style of the whole landing page, the same five words for every block: <code>lined</code> puts the plans in cells between the lines of the page's frame, <code>plain</code> is columns without lines, <code>cards</code> floating cards on a muted ground, <code>contrast</code> bold type with the recommended plan dark, and <code>soft</code> tinted boxes with a glow and pills. A frame around the page sets it for every block in it; a block's own <code>look</code> wins. <code>contrast-scheme</code> makes the dark plan light on a dark page.
      </p>
      <DocsDemo name="pricing-plans/Looks" />
    </DocsSection>

    <DocsSection title="A plan">
      <p>
        <code>badge</code> is a word beside the name; the <code>highlight</code>ed plan says <code>messages.recommended</code> without one. <code>priceText</code> replaces the price (<code>Custom</code>), <code>from</code> writes "From" before it, <code>unit</code> replaces <code>/month</code>, <code>note</code> is a line below it and <code>includes</code> one more, such as what the plan holds. A feature is text, or an object that can be <code>included: false</code> (a minus, and "Not included" for a screen reader), have an <code>info</code> tooltip or a <code>badge</code>. The button is <code>cta</code>, a link of the app with <code>to</code>; it also sends <code>@select</code>.
      </p>
    </DocsSection>

    <DocsSection title="One plan, or a list">
      <p>
        <code>layout="spotlight"</code> puts a plan's list beside its price, for a product with one plan. <code>layout="list"</code> gives each plan a row, its features in a line.
      </p>
      <DocsDemo name="pricing-plans/Spotlight" />
      <DocsDemo name="pricing-plans/List" />
    </DocsSection>

    <DocsSection title="By use">
      <p>
        With <code>meter</code> a slider of steps is above the plans. A plan with <code>tiers</code> takes the price of the tier that reaches the chosen use, and the first plan that fits is highlighted, with <code>messages.fits</code>. Plans whose tiers end below it are faded. <code>custom: true</code> adds a stop beyond every step, where the plan without tiers (a talk with sales) is the one that fits. <code>v-model:usage</code> is the step, or <code>Infinity</code> for that stop.
      </p>
      <DocsDemo name="pricing-plans/Usage" />
    </DocsSection>

    <DocsSection title="Periods, currencies and words">
      <p>
        <code>periods</code> are the ways to pay. A <code>discount</code> takes a share off every plan with one price, a plan can also give a price per period, and the period's <code>note</code> fills in <code>{price}</code> and <code>{total}</code> (the price for all its <code>months</code>). Its badge says <code>messages.save</code> with the discount, or what <code>badge</code> says. <code>currency</code> and the provider's <code>locale</code> decide how prices are written; every text is in <code>messages</code>. The <code>footer</code> slot is a row below the plans.
      </p>
      <DocsDemo name="pricing-plans/Periods" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        The switch of periods is native radio buttons in a <code>fieldset</code>, so it is one stop of Tab and the arrows choose, before the page has hydrated too. Each plan is an <code>article</code> named by its heading (<code>heading-level</code>, 3 by default). A price is read as one text ("$24 /month"), while the eye gets a small sign and a large number. Info icons are buttons with a tooltip.
      </p>
    </DocsSection>

    <DocsApi component="MPricingPlans" />
  </DocsPage>
</template>
