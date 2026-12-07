<template>
  <DocsPage
    title="Slider"
    description="A number or a range on a line."
    component="MSlider"
  >
    <DocsPlayground
      component="MSlider"
      :initial="{ label: 'Volume', modelValue: 40, showValue: true }"
      :hide="['name']"
      :controls="{
        modelValue: { kind: 'choice', options: [{ label: 'One', value: 40 }, { label: 'Range', value: [25, 70] }] },
        marks: { kind: 'choice', options: [{ label: 'None', value: undefined }, { label: 'Each step', value: true }, { label: 'With labels', value: [{ value: 0, label: 'Low' }, { value: 50, label: 'Mid' }, { value: 100, label: 'High' }] }] },
        step: { kind: 'choice', options: [{ label: '1', value: 1 }, { label: '5', value: 5 }, { label: '10', value: 10 }, { label: '0.1', value: 0.1 }, { label: 'marks', value: 'marks' }] },
        format: { kind: 'choice', options: [{ label: 'Number', value: undefined }, { label: 'Percent', value: { style: 'unit', unit: 'percent' } }, { label: 'Euro', value: { style: 'currency', currency: 'EUR' } }] },
      }"
    />

    <DocsDemo name="slider/Basic" />

    <p>
      Use it where the exact number does not matter much. Where it does, put a number field beside it, or use only that.
    </p>

    <DocsSection title="Range">
      <p>
        With two numbers in <code>v-model</code> it is a range. <code>minDistance</code> keeps them apart.
      </p>
      <DocsDemo name="slider/Range" />
    </DocsSection>

    <DocsSection title="Variants">
      <DocsDemo name="slider/Variants" />
    </DocsSection>

    <DocsSection title="Steps and marks">
      <p>
        <code>marks</code> shows a dot for each step, or those you list. With <code>step="marks"</code> only they can be chosen.
      </p>
      <DocsDemo name="slider/Marks" />
    </DocsSection>

    <DocsSection title="From the middle">
      <p>
        The filled part starts at <code>origin</code>.
      </p>
      <DocsDemo name="slider/Origin" />
    </DocsSection>

    <DocsSection title="Value at the thumb">
      <p>
        It is there while someone uses the slider, or with <code>valueLabel</code> always or never. <code>valuePlacement</code> puts it above or below.
      </p>
      <DocsDemo name="slider/ValueLabel" />
    </DocsSection>

    <DocsSection title="Format">
      <p>
        <code>format</code> is for the eye and for screen readers: options of <code>Intl.NumberFormat</code>, or a function. With a function the line does not have to be even.
      </p>
      <DocsDemo name="slider/Format" />
    </DocsSection>

    <DocsSection title="Icons and fields">
      <DocsDemo name="slider/Around" />
    </DocsSection>

    <DocsSection title="Vertical">
      <p>
        It is 12rem tall. A class such as <code>h-64</code> changes that.
      </p>
      <DocsDemo name="slider/Vertical" />
    </DocsSection>

    <DocsSection title="States">
      <DocsDemo name="slider/States" />
    </DocsSection>

    <DocsSection title="Sizes">
      <DocsDemo name="slider/Sizes" />
      <DocsSection title="Own measures" :level="3">
        <p>
          <code>trackSize</code> is how thick the line is, <code>thumbSize</code> and <code>thumbWidth</code> the thumb across and along it. Numbers are in sixteenths of a <code>rem</code>.
        </p>
        <DocsDemo name="slider/Measures" />
      </DocsSection>
    </DocsSection>

    <DocsSection title="While it moves">
      <p>
        <code>v-model</code> follows the thumb. For something slow, such as a search, use <code>change</code>, which comes once the thumb is let go.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part: <code>header</code>, <code>value</code>, <code>rail</code>, <code>track</code>, <code>thumb</code>, <code>bubble</code>, <code>mark</code>, <code>markLabel</code>, <code>icon</code> and the message below.
      </p>
      <DocsDemo name="slider/Styling" />
    </DocsSection>

    <DocsSection title="Keyboard">
      <ul>
        <li>Arrow keys move it by a step, with Shift or as Page Up and Page Down by a tenth of the line.</li>
        <li>Home and End go to the ends.</li>
      </ul>
    </DocsSection>

    <DocsApi component="MSlider" />
  </DocsPage>
</template>
