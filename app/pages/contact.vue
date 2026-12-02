<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({
  title: `Contact | ${PROFILE.name}`,
  description: `Get in touch with ${PROFILE.name} — ${PROFILE.description}.`,
})

const [emailLocal, emailDomain] = PROFILE.email.split('@')

// Shown as labeled tiles in the "Find Me" box. The text labels also give each
// link an accessible name (they used to be icon-only).
const FIND_ME_LINKS = [
  { label: 'GitHub', icon: 'fa-brands fa-github', href: SOCIAL_LINKS.github },
  { label: 'LinkedIn', icon: 'fa-brands fa-linkedin', href: SOCIAL_LINKS.linkedin },
  { label: 'Figma', icon: 'fa-brands fa-figma', href: SOCIAL_LINKS.figma },
  { label: 'Twitter', icon: 'fa-brands fa-twitter', href: SOCIAL_LINKS.twitter },
] as const
</script>

<template>
  <section class="contact">
    <PageHeader>
      <div>Contact</div>
    </PageHeader>

    <!-- Same structure as About: a purple panel holding content boxes. -->
    <Panel class="contact-panel">
      <AppSection :show-header="false" tone="dark" class="contact-message">
        <h1 class="message-title">Let's Build Something Awesome Together!</h1>
        <h2 class="message-subtitle">Get in Touch</h2>
        <a target="_blank" :href="`mailto:${PROFILE.email}?subject=Let's work together`" class="email">{{ emailLocal }}<font-awesome-icon icon="fa-solid fa-at" />{{ emailDomain }}</a>
      </AppSection>

      <AppSection title="Find Me" class="contact-links">
        <ul class="link-grid">
          <li v-for="link in FIND_ME_LINKS" :key="link.label">
            <a :href="link.href" target="_blank" rel="noopener" class="link-tile">
              <font-awesome-icon :icon="link.icon" class="link-icon" aria-hidden="true" />
              <span class="link-label">{{ link.label }}</span>
            </a>
          </li>
        </ul>
      </AppSection>
    </Panel>

    <div class="contact-footer footer">
      <Footer>
        <p>Let's chat! You can find me here as well: </p>
        <div class="footer-icon-group">
          <a target="_blank" rel="noopener" :href="SOCIAL_LINKS.discord" aria-label="Discord"><font-awesome-icon icon="fa-brands fa-discord" size="xl" class="footer-icon" /></a>
          <a target="_blank" rel="noopener" :href="SOCIAL_LINKS.steam" aria-label="Steam"><font-awesome-icon icon="fa-brands fa-steam" size="xl" class="footer-icon" /></a>
          <a target="_blank" rel="noopener" :href="SOCIAL_LINKS.youtubeMusic" aria-label="YouTube Music"><YtMusicMark class="fa-xl footer-icon" /></a>
        </div>
      </Footer>
    </div>
  </section>
</template>

<style scoped>
/* Purple panel, matching the About page's .bio-container. */
.contact-panel {
  box-sizing: border-box;
  width: 100%;
  flex-wrap: wrap;
  gap: 1.2em;
  padding: 1.2em;
  background-color: var(--primary-shade);
}

/* Side by side on wider screens (message a bit wider), stacking once there
   isn't room for both at their minimum widths. */
.contact-panel .contact-message {
  flex: 3 1 320px;
}

.contact-panel .contact-links {
  flex: 2 1 240px;
}

/* ---- Message box (dark) ---- */
.contact-message {
  text-align: center;
}

.message-title {
  font-size: 2rem;
  line-height: 1.2;
  margin: 0;
  text-wrap: balance;
}

.message-subtitle {
  font-size: 1.4rem;
  margin: 0;
  color: var(--section-caption);
}

.email {
  font-size: 1.2rem;
  color: var(--section-highlight);
}

/* ---- Find Me box: 2x2 grid of labeled link tiles ---- */
.link-grid {
  flex: 1;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.link-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 100%;
  box-sizing: border-box;
  padding: 12px 8px;
  background-color: var(--section-raised);
  border-radius: 12px;
  color: var(--section-fg);
  text-decoration: none;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.link-tile:hover,
.link-tile:focus-visible {
  transform: translate(-2px, -2px);
  box-shadow: 3px 3px 0 var(--primary-shade-dark);
}

.link-icon {
  font-size: 1.8rem;
  color: var(--section-icon);
}

.link-label {
  font-size: 0.95rem;
}

@media (prefers-reduced-motion: reduce) {
  .link-tile {
    transition: none;
  }

  .link-tile:hover,
  .link-tile:focus-visible {
    transform: none;
  }
}

/* ---- Footer bubble ---- */
.footer-icon-group {
  display: flex;
  flex-direction: row;
  justify-content: space-around;
}

.footer-icon {
  color: var(--primary-shade-dark);
}
</style>
