<template>
  <DocsPage
    title="Autocomplete"
    description="Find one or more out of a list by typing. Only what is in the list can be chosen."
    component="MAutocomplete"
  >
    <DocsPlayground
      component="MAutocomplete"
      :initial="{ label: 'City', options: ['Ankara', 'Bursa', 'İstanbul', 'İzmir'], modelValue: 'İzmir' }"
      :hide="['name']"
    />

    <DocsSection title="Basic">
      <p>
        Type “istanbul”, “mugla” or “sanli”: capitals and accents do not matter. What fits best comes first, and what was found is marked. Enter takes the first.
      </p>
      <DocsDemo name="autocomplete/Basic" />
    </DocsSection>

    <DocsSection title="People">
      <p>
        Descriptions are searched too, and so are <code>keywords</code>, which nobody sees. With more words each has to be there, in any order.
      </p>
      <DocsDemo name="autocomplete/People" />
    </DocsSection>

    <DocsSection title="More than one">
      <p>
        Backspace in an empty field removes the last tag.
      </p>
      <DocsDemo name="autocomplete/Multiple" />
    </DocsSection>

    <DocsSection title="Thousands of options">
      <p>
        There is nothing to turn on. Above 100 rows only those in view are in the page. Try “paulo 99”.
      </p>
      <DocsDemo name="autocomplete/Thousands" />
    </DocsSection>

    <DocsSection title="From a server">
      <p>
        Set <code>:filter="false"</code>, follow <code>v-model:search</code> and fill <code>options</code>. What is selected keeps its label when it is no longer among them. For a value that is there from the start, put its option in.
      </p>
      <DocsDemo name="autocomplete/Server" />
    </DocsSection>

    <DocsSection title="Your own filter">
      <p>
        The order then stays as it is.
      </p>
      <DocsDemo name="autocomplete/Filter" />
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> takes the same parts as a select. The marks of what was found take theirs under <code>highlight</code>, as <code>highlightMark</code>.
      </p>
      <DocsDemo name="autocomplete/Styling" />
    </DocsSection>

    <DocsSection title="Customisation">
      <p>
        <NuxtLink to="/components/highlight">MHighlight</NuxtLink> marks what was found in your own rows.
      </p>
      <DocsDemo name="autocomplete/Custom" />
    </DocsSection>

    <DocsSection title="Select, autocomplete or combobox">
      <p>
        A <NuxtLink to="/components/select">select</NuxtLink> is for a list that is read in one go. An autocomplete is for a list that is searched. A <NuxtLink to="/components/combobox">combobox</NuxtLink> also takes what is not in the list.
      </p>
    </DocsSection>

    <DocsApi component="MAutocomplete" />
  </DocsPage>
</template>
