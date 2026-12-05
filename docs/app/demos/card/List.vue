<template>
  <div class="grid w-full max-w-lg gap-6">
    <MCard title="Account" layout="outside" flush>
      <MList variant="flush" divided>
        <MListItem title="ada@acme.dev" description="Owner" icon="person" />
        <MListItem title="Plan" description="Credits, invoices and payment" icon="credit_card" href="#plan">
          <template #trailing>
            Free <MIcon name="chevron_right" />
          </template>
        </MListItem>
        <MListItem title="Keys" description="For programs that act for you" icon="key" href="#keys">
          <template #trailing>
            <MIcon name="chevron_right" />
          </template>
        </MListItem>
      </MList>
    </MCard>
    <MCard title="Connected" layout="layered" flush>
      <template #actions>
        <MButton variant="text" icon="add">
          Add
        </MButton>
      </template>
      <MList variant="flush" divided>
        <MListItem title="acme.dev" trailing="Active" />
        <MListItem title="docs.acme.dev" trailing="Waiting" />
      </MList>
    </MCard>
  </div>
</template>
