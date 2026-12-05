<template>
  <MTimeline class="max-w-lg">
    <MTimelineItem heading title="Today" />
    <MTimelineItem :avatar="{ name: 'Elif Kaya' }" time="15:26" datetime="2026-12-05T15:26">
      <template #title>
        Elif Kaya <span class="font-normal text-on-surface-variant">left a comment</span>
      </template>
      <div class="rounded-md bg-on-surface/4 p-3">
        The invoice for November is missing the tax number. Can you add it?
      </div>
    </MTimelineItem>
    <MTimelineItem icon="label" time="15:25">
      <template #title>
        <span class="font-normal text-on-surface-variant">Added</span> <MTag label="billing" size="sm" color="info" />
      </template>
    </MTimelineItem>
    <MTimelineItem icon="mail" title="Receipt sent" description="to billing@acme.dev" time="15:25">
      <MButton size="sm" variant="outlined">
        Send again
      </MButton>
    </MTimelineItem>
    <MTimelineItem heading title="Yesterday" />
    <MTimelineItem icon="credit_card" color="success" title="Payment of $15.00 received" time="09:12" />
    <MTimelineItem icon="credit_card_off" color="error" title="Payment failed" description="The card has expired" time="09:10" />
  </MTimeline>
</template>
