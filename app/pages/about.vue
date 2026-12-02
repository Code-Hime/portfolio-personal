<script setup lang="ts">
import type { StickerShape } from '~/types'

definePageMeta({ layout: 'default' })
useSeoMeta({
  title: `About | ${PROFILE.name}`,
  description: `${PROFILE.description}, and creative problem solver based in ${PROFILE.location}.`,
})
const ResumePdf = '/DossLauren_Resume2026.pdf'

// Decorative stickers slapped around the bio box. `id` maps to a position class
// (.accent-sticker--<id>) in the styles below.
// iconScale enlarges an icon to fill roomier shapes (the heart).
const ACCENT_STICKERS: { id: string, shape: StickerShape, color: string, icon: string, tilt: number, iconScale?: number }[] = [
  { id: 'vue', shape: 'heart', color: '#41B883', icon: 'fa-brands fa-vuejs', tilt: -14, iconScale: 1.3 },
  { id: 'ts', shape: 'burst', color: '#3178C6', icon: 'ts-mark', tilt: 12 },
  { id: 'html', shape: 'squircle', color: '#E34F26', icon: 'fa-brands fa-html5', tilt: 9 },
  { id: 'csharp', shape: 'hexagon', color: '#9B4F96', icon: 'fa-solid fa-code', tilt: -8 },
  { id: 'figma', shape: 'star', color: '#F24E1E', icon: 'fa-brands fa-figma', tilt: 7 },
]
</script>

<template>
  <section class="about">
    <div class="about-body">
      <PageHeader class="about-title">
        <div>About</div>
      </PageHeader>
      <Panel class="bio-container">
        <div class="col bio-img">
          <NuxtImg src="/portrait.jpg" class="bio-portrait border-sm" :alt="PROFILE.name" />
        </div>

        <AppSection title="Basics" class="bio-basics">
          <DetailRow label="Title" :value="PROFILE.shortDescription" />
          <DetailRow label="Located" :value="PROFILE.location" />
          <DetailRow label="Pronouns" :value="PROFILE.pronouns" />
          <DetailRow label="Pup's Name" :value="PROFILE.pet" />
        </AppSection>


        <AppSection :show-header="false" tone="dark" class="bio-typing">
          <div class="message-text">I'm Lauren </div>
          <ClientOnly>
            <VueWriter :array="[...ABOUT_DESCRIPTORS]" class="typing descriptors" />
            <VueWriter :array="[...ABOUT_ROLES]" class="typing roles" />
          </ClientOnly>
        </AppSection>

        <AppSection title="Interests" class="bio-interests">
          <div class="interest-wrap">
            <ul class="interest-grid">
              <li v-for="item in INTERESTS" :key="item.label" class="interest-tile">
                <span class="interest-icons" aria-hidden="true">
                  <font-awesome-icon :icon="item.prependIcon" size="xl" />
                  <font-awesome-icon v-if="item.appendIcon" :icon="item.appendIcon" size="xl" />
                </span>
                <span class="interest-label">{{ item.label }}</span>
              </li>
            </ul>
          </div>
        </AppSection>

        <AppSection title="Currently" class="bio-currently">
          <div class="currently-list">
            <DetailRow v-for="item in CURRENTLY" :key="item.label" :label="item.label" :value="item.value" />
          </div>
        </AppSection>

        <div class="col bio-cta">
          <a :href="ResumePdf" target="_blank">
            <AppButton variant="accent" class="resume-btn">
              View Resume
            </AppButton>
          </a>
        </div>

        <div class="bio-stickers" aria-hidden="true">
          <AppSticker
            v-for="s in ACCENT_STICKERS"
            :key="s.id"
            :class="['accent-sticker', `accent-sticker--${s.id}`]"
            :shape="s.shape"
            :color="s.color"
            :tilt="s.tilt"
            :style="{ '--icon-scale': s.iconScale ?? 1 }"
          >
            <TsMark v-if="s.icon === 'ts-mark'" />
            <font-awesome-icon v-else :icon="s.icon" size="2x" />
          </AppSticker>
        </div>
      </Panel>
    </div>
    <div class="about-footer footer">
      <Footer>
        <p>Questions? Comments? Magic the Gathering strategies? Interested in working together?</p>
        <NuxtLink to="/contact">Get in touch...</NuxtLink>
      </Footer>
    </div>
  </section>
</template>

<style scoped>
.about-body {
  /* Sticker size lives here (not on .bio-stickers) so the title spacing below
     can follow it. Scales smoothly with the viewport (60px on phones up to
     108px on wide desktop) instead of stepping at breakpoints. */
  --sticker-size: clamp(60px, 8vw, 108px);
  width: 100%;
}

/* The top corner stickers poke ~18% of their size above the box, so give the
   title enough room below it that they never touch it (or its 4px shadow):
   leaves a small ~8px gap at every width. */
.about-body .about-title {
  margin-bottom: calc(var(--sticker-size) * 0.2 + 10px);
}

.bio-container {
  flex-flow: wrap;
  gap: 1.2em;
  padding: 1.2em 1.2em;
  background-color: var(--primary-shade);
  justify-content: center;
  align-content: center;
}

/* Wider than the global .col (250px) so the square photo matches the height of
   the Basics section beside it (~275px). */
.bio-img {
  --portrait-shadow: 4px;
  flex-basis: 275px;
}

.bio-portrait {
  /* Block, not inline, so there's no descender gap under the image. */
  display: block;
  box-sizing: border-box;
  /* Shrink by the shadow offset and reserve that space in the column, so the
     photo *plus* its shadow ends flush with the Basics section beside it. */
  width: calc(100% - var(--portrait-shadow));
  margin: 0 var(--portrait-shadow) var(--portrait-shadow) 0;
  object-fit: cover;
  flex-grow: 1;
  box-shadow: var(--portrait-shadow) var(--portrait-shadow) var(--primary-shade-dark);
}

.resume-btn {
  width: 100%;
  background-color: var(--success-shade);
  text-align: center;
  margin-bottom: 8px;
  height: 98%;
  align-self: stretch;
}

.bio-cta {
  flex-basis: 100%;
  
   a {
    font-family: var(--font-bold);
    font-size: 1.4rem;
    text-transform: uppercase;
    color: var(--neutral-shade);
    text-shadow: none;
    text-decoration: none;
  }
}

/* "I'm Lauren" is the only dark box. With a fixed source order no two-tone
   pattern alternates at every width (a desktop checkerboard puts two dark boxes
   side by side at tablet widths), so one dark accent box avoids clashes
   everywhere. Visual order always matches source order (no CSS `order` swaps),
   so nothing jumps around on resize and reading order is consistent.
   Desktop: Interests and Currently share the second row (Interests a bit wider
   so its 2x2 tile labels have room), with the resume bar full-width below. */
@media (min-width: 1150px) {
  .bio-interests {
    flex: 3 1 0;
  }

  .bio-currently {
    flex: 2 1 0;
  }
}

/* ---- Decorative stickers stuck around the bio box ---- */
.bio-container {
  position: relative;
}

/* Overlay covering the panel; stickers are positioned against its edges and
   hang over them. It ignores the pointer so it never blocks the content below;
   the stickers themselves opt back in for their hover wiggle. */
.bio-stickers {
  /* --sticker-size is set on .about-body. How far stickers hang past the box: further sideways (there's page margin
     there) than vertically (the page header sits just above the box). */
  --overhang-x: calc(var(--sticker-size) * -0.55);
  --overhang-y: calc(var(--sticker-size) * -0.22);
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 2;
}

.accent-sticker {
  position: absolute;
  pointer-events: auto;
  /* Icons inside are sized in em (2x), so scale them with the sticker. */
  font-size: calc(var(--sticker-size) * 0.17 * var(--icon-scale, 1));
}

.accent-sticker--vue {
  top: var(--overhang-y);
  left: var(--overhang-x);
}

.accent-sticker--ts {
  top: var(--overhang-y);
  right: var(--overhang-x);
}

/* Side stickers land beside different content as the box height changes per
   breakpoint, so they hang mostly outside (70%) and only cover the panel's
   border/padding, never section headings or text.
   HTML (orange) sits on the right so it isn't beside the orange Figma star. */
.accent-sticker--html {
  top: 38%;
  right: calc(var(--sticker-size) * -0.7);
}

.accent-sticker--csharp {
  top: 60%;
  left: calc(var(--sticker-size) * -0.7);
}

.accent-sticker--figma {
  bottom: calc(var(--sticker-size) * -0.45);
  left: 12%;
}

/* Basics rows: exact edge inset, any extra height goes between rows. */
.bio-basics {
  --app-section-justify: space-between;
}

/* Currently: a single column of pills; extra height goes between rows. */
.currently-list {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 8px;
}

/* Interests: a 2x2 grid of tiles (icons above label) instead of full-width
   pills, two rows at every width. The wrap fills the section's height so tiles
   keep the same 10px inset as the sides when the section is stretched to match
   its neighbor. */
.interest-wrap {
  /* Tile content below is sized from this box's width (cqi units). */
  container-type: inline-size;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.interest-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.interest-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(6px, 1.4cqi, 8px);
  padding: 10px 8px;
  background-color: var(--section-raised);
  border-radius: 12px;
  text-align: center;
}

/* Icons and labels grow smoothly with the Interests box width (phone sizes up
   to ~34px icons / 18px labels on wide layouts) rather than jumping at a
   breakpoint. */
.interest-icons {
  display: flex;
  gap: clamp(10px, 2.4cqi, 14px);
  font-size: clamp(1rem, 3.8cqi, 1.4rem);
  color: var(--section-icon);
}

.interest-label {
  font-size: clamp(0.9rem, 3cqi, 1.125rem);
  line-height: 1.25;
  text-wrap: balance;
}

.bio-typing {
  --app-section-bg: var(--accent-shade-light);
  text-align: center;
  word-wrap: break-word;
  overflow-wrap: break-word;
  overflow: hidden;
}

.typing {
  font-size: 1.4rem;
  padding-top: 8px;
}

.descriptors {
  color: var(--section-highlight);
}

.message-text {
  font-size: 1.6rem;
  font-family: var(--font-demi-bold);
  text-shadow: var(--primary-shade-60) 2px 2px;
}
</style>
