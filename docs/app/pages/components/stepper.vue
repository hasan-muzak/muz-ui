<template>
  <DocsPage
    title="Stepper"
    description="A task in steps, and how far it is."
    component="MStepper"
  >
    <DocsPlayground
      component="MStepper"
      :initial="{
        modelValue: 'role',
        steps: [
          { value: 'personal', label: 'Personal', description: 'Name and address', content: 'Who are you?' },
          { value: 'role', label: 'Role', description: 'What you do', content: 'What will you do?' },
          { value: 'summary', label: 'Summary', description: 'Check and send', content: 'Is everything right?' },
        ],
      }"
      :controls="{ modelValue: { kind: 'select', options: ['personal', 'role', 'summary'] } }"
    />

    <DocsDemo name="stepper/Basic" />

    <p>
      <code>steps</code> are the steps in order, and <code>v-model</code> is the <code>value</code> of the open one. The steps someone has passed count as done, also after going back. Set <code>complete</code> on a step to decide it yourself.
    </p>

    <DocsSection title="Variants">
      <DocsDemo name="stepper/Variants" />
    </DocsSection>

    <DocsSection title="With content">
      <p>
        <code>#panel</code> is the content of each step. It receives <code>next</code> and <code>previous</code>. <code>finish</code> is sent by <code>next</code> in the last step. To check a form first, call <code>next</code> when it is valid.
      </p>
      <p>
        With <code>linear</code> nobody can jump ahead. Panels stay in the page once they were open, so what was filled in is kept.
      </p>
      <DocsDemo name="stepper/Panels" />
    </DocsSection>

    <DocsSection title="Vertical">
      <p>
        With the <code>line</code> the content folds out below its step.
      </p>
      <DocsDemo name="stepper/Vertical" />
      <p>
        With the other variants it is beside the steps, and below them where there is no room.
      </p>
      <DocsDemo name="stepper/Sidebar" />
    </DocsSection>

    <DocsSection title="States">
      <p>
        A step can have an <code>error</code>, be <code>loading</code> or <code>disabled</code>.
      </p>
      <DocsDemo name="stepper/States" />
    </DocsSection>

    <DocsSection title="Only to look at">
      <p>
        <code>readonly</code> steps are not buttons, for the progress of an order for example.
      </p>
      <DocsDemo name="stepper/Readonly" />
    </DocsSection>

    <DocsSection title="Sizes and radius">
      <DocsDemo name="stepper/Sizes" />
    </DocsSection>

    <DocsSection title="Small screens">
      <p>
        A horizontal line with three steps or more shows only the text of the open one where there is little room. The others are still read by screen readers. It looks at its own width and not at that of the window.
      </p>
    </DocsSection>

    <DocsSection title="Styling">
      <p>
        <code>ui</code> reaches every part of every step: <code>indicator</code> with its <code>number</code> or <code>indicatorIcon</code>, <code>label</code>, <code>description</code>, <code>connector</code> and the <code>progress</code> in its line, and the <code>panel</code>.
      </p>
      <DocsDemo name="stepper/Styling" />
    </DocsSection>

    <DocsApi component="MStepper" />
  </DocsPage>
</template>
