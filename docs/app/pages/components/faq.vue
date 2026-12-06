<script setup lang="ts">
import { faq } from '../../demos/pricing/data'
</script>

<template>
  <DocsPage
    title="FAQ"
    description="Questions and answers for a landing or pricing page: beside a heading, in one column or two, with structured data for search engines."
    component="MFaq"
  >
    <DocsPlayground
      component="MFaq"
      :initial="{ items: faq.slice(0, 4), title: 'Frequently asked questions', class: 'w-full' }"
      :hide="['items']"
    />

    <p>
      An <code>MAccordion</code> of <code>items</code>, each a <code>question</code> and an <code>answer</code>, and a heading. The answers stay in the page while closed, so search engines and the browser's "find in page" reach them. The <code>aside</code> slot is below the heading, for a way to ask something else; the <code>answer</code> slot takes markup.
    </p>
    <DocsDemo name="faq/Side" />

    <DocsSection title="Layouts">
      <p>
        <code>side</code> (the default) puts the heading beside the questions, where it stays while they scroll by. <code>columns</code> splits the questions into two accordions under the heading, <code>stack</code> is one narrow column, centred.
      </p>
      <DocsDemo name="faq/Layouts" />
    </DocsSection>

    <DocsSection title="Structured data">
      <p>
        <code>structured-data</code> adds the questions as a schema.org <code>FAQPage</code> in a JSON-LD script, rendered on the server, which search engines read. It uses the plain text of <code>answer</code>, also when the slot shows markup. Use it for questions the page itself answers, and only once per page. <code>faqStructuredData(items)</code> gives the same text, for <code>useHead</code>.
      </p>
    </DocsSection>

    <DocsSection title="Looks">
      <DocsDemo name="faq/Looks" />
    </DocsSection>

    <DocsApi component="MFaq" />
  </DocsPage>
</template>
