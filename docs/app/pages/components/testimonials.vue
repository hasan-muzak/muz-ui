<script setup lang="ts">
import { quotes } from '~/demos/testimonials/people'
</script>

<template>
  <DocsPage
    title="Testimonials"
    description="What customers say: a grid, a wall of love, one big quote, posts from other sites, a carousel, or columns that move."
    component="MTestimonials"
  >
    <DocsPlayground
      component="MTestimonials"
      :initial="{ items: quotes, class: 'w-full' }"
      :hide="['items', 'messages', 'current']"
    />

    <p>
      A quote has its author (<code>name</code>, <code>role</code>, <code>company</code>, and an <code>avatar</code> or their initials), and may have stars (<code>rating</code>, read as "4.5 out of 5"), a figure it is about (<code>metric</code>) and a <code>link</code> to the whole story. Each is a <code>figure</code> with a <code>blockquote</code> and its author in the <code>figcaption</code>. The people and companies on this page are made up.
    </p>
    <DocsDemo name="testimonials/Grid" />

    <DocsSection title="Looks">
      <p>
        The same five looks as every landing block. A <code>featured</code> quote is a dark cell, or a light one in the dark band of <code>contrast</code>.
      </p>
      <DocsDemo name="testimonials/Looks" />
    </DocsSection>

    <DocsSection title="Wall of love">
      <p>
        <code>layout="masonry"</code> lets quotes of any length fill columns, as many as fit up to <code>columns</code>.
      </p>
      <DocsDemo name="testimonials/Masonry" />
    </DocsSection>

    <DocsSection title="Posts">
      <p>
        A quote with a <code>platform</code> (<code>x</code>, <code>linkedin</code>, <code>bluesky</code>, <code>github</code>, <code>youtube</code>, <code>discord</code>) looks like a post: the author and their <code>handle</code> on top, the platform's logo in the corner, its <code>date</code> below, and no quotation marks.
      </p>
      <DocsDemo name="testimonials/Posts" />
    </DocsSection>

    <DocsSection title="One big quote">
      <p>
        <code>layout="single"</code> shows the first quote large, with the company's <code>logo</code> above it. The <code>media</code> slot puts a picture or the thumbnail of a video beside it.
      </p>
      <DocsDemo name="testimonials/Single" />
    </DocsSection>

    <DocsSection title="Carousel">
      <p>
        <code>layout="carousel"</code> shows one at a time, in a row that snaps, so it can be swiped. The arrows and dots are buttons with names; the quotes out of view are inert, so Tab does not go into them. <code>v-model:current</code> is the one shown.
      </p>
      <DocsDemo name="testimonials/Carousel" />
    </DocsSection>

    <DocsSection title="Marquee">
      <p>
        <code>layout="marquee"</code> deals the quotes into columns that move up and down at their own speed and stop under the pointer. With <code>disable-animation</code> or less motion asked for, the columns stand still at full height.
      </p>
      <DocsDemo name="testimonials/Marquee" />
    </DocsSection>

    <DocsApi component="MTestimonials" />
  </DocsPage>
</template>
