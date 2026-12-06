<script setup lang="ts">
import { meters } from '../../demos/pricing/data'
</script>

<template>
  <DocsPage
    title="Pricing calculator"
    description="Pricing by use: fields for what a customer expects to use, and the cost of it as they move, with volume tiers, credits or any formula."
    component="MPricingCalculator"
  >
    <DocsPlayground
      component="MPricingCalculator"
      :initial="{ fields: meters, base: 24, class: 'w-full' }"
      :hide="['fields', 'estimate', 'messages', 'modelValue']"
    />

    <p>
      Each field is a value of the model, by its <code>key</code>. A field with a <code>rate</code> or <code>tiers</code> is a meter: what is above <code>included</code> costs <code>rate</code> for each <code>per</code> units, and the summary has a line for it. <code>base</code> is a fixed fee, <code>yearly</code> adds the cost of a year. A number with a <code>max</code> is a slider, one without a number field, a field with <code>options</code> a grid of choices or, with <code>control="select"</code>, a select.
    </p>
    <DocsDemo name="pricing-calculator/Meters" />

    <DocsSection title="Volume tiers">
      <p>
        <code>tiers</code> lower the rate as use grows. <code>graduated</code> (the default) prices the units inside each tier at its rate, as most usage pricing does: the first million requests at $0.40 per 1K, the next four at $0.30. <code>volume</code> prices every unit at the rate of the tier the total lands in. <code>tieredCost()</code> is exported for the same maths elsewhere.
      </p>
    </DocsSection>

    <DocsSection title="Any formula">
      <p>
        <code>estimate</code> takes the values and returns the total, lines and a detail, for a price that is not a sum of meters: GPUs by the hour times a count, days and hours, or credits bought in packs. The <code>actions</code> slot is given the values, for a button that takes them along.
      </p>
      <DocsDemo name="pricing-calculator/Gpu" />
      <p>
        <code>layout="inline"</code> puts the total below the fields, for a calculator inside a section of text. Here every action costs credits, and credits cost less in bulk (<code>mode: 'volume'</code>).
      </p>
      <DocsDemo name="pricing-calculator/Credits" />
    </DocsSection>

    <DocsSection title="Looks">
      <p>
        The five looks of the landing blocks. In <code>contrast</code> the summary is a dark panel (<code>contrast-scheme</code>); in <code>lined</code> the two halves sit between the frame's lines.
      </p>
      <DocsDemo name="pricing-calculator/Looks" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        Sliders are named by their label and say their value with the unit. Choices are native radio buttons in a <code>fieldset</code>. The total is a polite live region, so a screen reader says the new cost after a change, and not the whole summary.
      </p>
    </DocsSection>

    <DocsApi component="MPricingCalculator" />
  </DocsPage>
</template>
