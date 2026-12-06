<script setup lang="ts">
import { plans, sections } from '../../demos/pricing/data'
</script>

<template>
  <DocsPage
    title="Pricing table"
    description="Every feature of every plan, in sections, with the plans, their prices and buttons at the top while it scrolls, and one plan at a time on a phone."
    component="MPricingTable"
  >
    <DocsPlayground
      component="MPricingTable"
      :initial="{ plans, sections: sections.slice(0, 2), class: 'w-full' }"
      :hide="['plans', 'sections', 'periods', 'messages', 'shownPlan']"
    />

    <p>
      The plans are the same objects as those of <code>MPricingPlans</code>, and <code>period</code> is the same period, so one <code>ref</code> drives both. A row has a value per plan, by the plan's <code>id</code> or in their order: <code>true</code> is a check, <code>false</code> a minus, text and numbers are written as they are (numbers in the provider's <code>locale</code>), and <code>{ value, note, info }</code> adds a second line or a tooltip. A row's <code>info</code>, <code>description</code> and <code>badge</code> are beside its label.
    </p>
    <DocsDemo name="pricing-table/Basic" />

    <DocsSection title="Sticky header and folding sections">
      <p>
        The header row is sticky, so the plans and their buttons stay in view. A sticky header of the page sets <code>--mz-pricing-sticky-top</code> to its height, and the plans stop below it. The header covers the rows with <code>--mz-pricing-bg</code>: a card's colour (<code>--mz-card-bg</code>) or the page's, unless a section sets its own. <code>collapsible</code> folds sections, and <code>:show-prices="false"</code> leaves only the names.
      </p>
      <DocsDemo name="pricing-table/Collapsible" />
    </DocsSection>

    <DocsSection title="On a phone">
      <p>
        Under 42rem of its own width, a container query and not the screen's, the table shows one plan beside the features, and a switch above it chooses which: the highlighted one first. <code>v-model:shown-plan</code> is that plan. The server renders it the same, as nothing is measured.
      </p>
    </DocsSection>

    <DocsSection title="Looks">
      <DocsDemo name="pricing-table/Looks" />
    </DocsSection>

    <DocsSection title="Accessibility">
      <p>
        It is a real <code>table</code>: plans are column headers, features row headers, sections a <code>th</code> over their rows, so a screen reader says "Audit log, Scale, Included". Checks and minuses have hidden words.
      </p>
    </DocsSection>

    <DocsApi component="MPricingTable" />
  </DocsPage>
</template>
