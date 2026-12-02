<script setup lang="ts">
import type { StickerShape } from '~/types'

definePageMeta({ layout: 'default' })
useSeoMeta({
  title: `About — ${PROFILE.name}`,
  description: `${PROFILE.description}, and creative problem solver based in ${PROFILE.location}.`,
})
const ResumePdf = '/DossLauren_Resume.pdf'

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
      <PageHeader>
        <div>About</div>
      </PageHeader>
      <Panel class="bio-container">
        <div class="col bio-img">
          <NuxtImg src="/portrait.jpg" class="bio-portrait border-sm" :alt="PROFILE.name" />
        </div>

        <AppSection title="Basics">
          <DetailRow label="Title" :value="PROFILE.description" />
          <DetailRow label="Located" :value="PROFILE.location" />
          <DetailRow label="Pronouns" :value="PROFILE.pronouns" />
          <DetailRow label="Pup's Name" :value="PROFILE.pet" />
        </AppSection>


        <AppSection :show-header="false" class="bio-typing">
          <div class="message-text">I'm Lauren </div>
          <ClientOnly>
            <VueWriter :array="[...ABOUT_DESCRIPTORS]" class="typing descriptors" />
            <VueWriter :array="[...ABOUT_ROLES]" class="typing roles" />
          </ClientOnly>
        </AppSection>

        <AppSection title="Interests">
          <div v-for="item in INTERESTS" :key="item.label" class="interest-item">
            <div class="interest-pill">
              <span><font-awesome-icon :icon="item.prependIcon" size="xl" /></span>
              {{ item.label }}
              <span v-if="item.appendIcon"><font-awesome-icon :icon="item.appendIcon" size="xl" /></span>
            </div>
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
  width: 100%;
}

.bio-container {
  flex-flow: wrap;
  gap: 1.2em;
  padding: 1.2em 1.2em;
  background-color: var(--primary-shade);
  justify-content: center;
  align-content: center;
}

.bio-portrait {
  width: 100%;
  object-fit: cover;
  flex-grow: 1;
  box-shadow: 4px 4px var(--primary-shade-dark);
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

/* ---- Decorative stickers stuck around the bio box ---- */
.bio-container {
  position: relative;
}

/* Overlay covering the panel; stickers are positioned against its edges and
   hang over them. It ignores the pointer so it never blocks the content below;
   the stickers themselves opt back in for their hover wiggle. */
.bio-stickers {
  --sticker-size: 108px;
  /* How far stickers hang past the box: further sideways (there's page margin
     there) than vertically (the page header sits just above the box). */
  --overhang-x: calc(var(--sticker-size) * -0.5);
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

/* HTML (orange) sits on the right so it isn't beside the orange Figma star. */
.accent-sticker--html {
  top: 38%;
  right: calc(var(--overhang-x) * 1.1);
}

.accent-sticker--csharp {
  top: 52%;
  left: calc(var(--overhang-x) * 1.1);
}

.accent-sticker--figma {
  bottom: calc(var(--sticker-size) * -0.45);
  left: 12%;
}

/* Tablet: less margin around the box, so shrink the stickers. */
@media (max-width: 1080px) {
  .bio-stickers {
    --sticker-size: 84px;
  }
}

/* Phone: very little side margin, so stickers shrink and hang a bit further
   out so the side ones mostly cover the panel's padding, not its content. */
@media (max-width: 756px) {
  .bio-stickers {
    --sticker-size: 60px;
    --overhang-x: calc(var(--sticker-size) * -0.6);
  }
}

.interest-item {
  display: flex;
  flex-direction: row;
  gap: 8px;
  text-align: center;
  margin-bottom: 8px;
}

.interest-pill {
  background-color: var(--accent-shade-light);
  padding: 4px 12px;
  border-radius: 16px;
  flex: 1;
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
  color: var(--primary-shade);
}

.message-text {
  font-size: 1.6rem;
  font-family: var(--font-demi-bold);
  text-shadow: var(--primary-shade-60) 2px 2px;
}
</style>
