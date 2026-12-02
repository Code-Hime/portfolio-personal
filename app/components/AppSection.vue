<script setup lang="ts">
withDefaults(defineProps<{
  title?: string
  showHeader?: boolean
  /** 'dark' swaps to the dark surface palette (see --section-* vars below). */
  tone?: 'light' | 'dark'
}>(), { showHeader: true, tone: 'light' })
</script>

<template>
  <div class="app-section col border-sm" :class="{ 'app-section--dark': tone === 'dark' }">
    <div v-if="showHeader" class="app-section-header">
      <div v-if="title" class="app-section-head-text">{{ title }}:</div>
    </div>
    <div class="app-section-content" :class="{ 'app-section-content--no-header': !showHeader }">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.app-section {
  /* Section palette. Children (DetailRow pills, Interests tiles, etc.) read
     these too, so a dark section restyles its contents automatically. */
  --section-header-bg: var(--accent-shade-light);
  --section-header-fg: var(--neutral-shade);
  --section-bg: var(--app-section-bg, var(--accent-shade));
  --section-fg: var(--neutral-shade);
  --section-raised: var(--accent-shade-light);
  --section-caption: var(--primary-shade-dark);
  --section-icon: var(--primary-shade-dark);
  --section-highlight: var(--primary-shade);

  display: flex;
  flex-direction: column;
  width: 100%;
  flex-grow: 2;
  color: var(--section-fg);
}

.app-section--dark {
  --section-header-bg: var(--primary-shade-dark);
  --section-header-fg: var(--accent-shade-light);
  --section-bg: var(--surface-dark);
  --section-fg: var(--accent-shade-light);
  --section-raised: var(--surface-dark-raised);
  --section-caption: var(--accent-shade);
  --section-icon: var(--accent-shade);
  --section-highlight: var(--success-shade);
}

.app-section-header {
  width: 100%;
  color: var(--section-header-fg);
  background-color: var(--section-header-bg);
  border-radius: 6px 6px 0px 0px;
  border-bottom: 2px solid var(--neutral-shade);
}

/* Fixed padding (not a % of the section height) so every header bar is the
   same height no matter how tall its section is. Left inset matches the 10px
   content inset below. */
.app-section-head-text {
  padding: 10px 10px 12px;
}

.app-section-content {
  display: flex;
  flex-direction: column;
  /* Override per section with --app-section-justify (e.g. space-between keeps
     the edge inset exact and puts any extra height between items instead). */
  justify-content: var(--app-section-justify, space-evenly);
  gap: 8px;
  /* Same inset on every side, so pills/tiles sit evenly inside the section. */
  padding: 10px;
  height: 100%;
  overflow: hidden;
  background-color: var(--section-bg);
  border-bottom-left-radius: 6px;
  border-bottom-right-radius: 6px;

  width: auto;
}

@media (min-width: 1080px) {
  .app-section-content {
    min-width: 275px;
  }
}
</style>
