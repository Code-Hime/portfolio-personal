<script setup lang="ts">
// Click-to-load Figma embed. A live Figma embed pulls in Figma's whole viewer
// and takes many seconds, so we show a lightweight preview card first and only
// create the iframe when someone asks for it.
const props = defineProps<{
  title: string
  embedUrl: string
  previewImage?: string
}>()

const active = ref(false)
const loaded = ref(false)
const frame = ref<HTMLIFrameElement | null>(null)

async function activate() {
  active.value = true
  // The button that had focus is gone; move keyboard focus to the embed.
  await nextTick()
  frame.value?.focus()
}

const frameTitle = computed(() => `${props.title} (interactive Figma prototype)`)
</script>

<template>
  <figure class="design-card">
    <div class="design-frame">
      <template v-if="active">
        <iframe
          ref="frame"
          :src="embedUrl"
          :title="frameTitle"
          allowfullscreen
          @load="loaded = true"
        />
        <div v-if="!loaded" class="design-loading" role="status">
          <span class="spinner" aria-hidden="true" />
          Loading prototype…
        </div>
      </template>

      <button
        v-else
        type="button"
        class="design-preview"
        :aria-label="`Load ${frameTitle}`"
        @click="activate"
      >
        <NuxtImg v-if="previewImage" :src="previewImage" alt="" class="preview-img" format="webp" loading="lazy" />
        <span v-else class="preview-placeholder" aria-hidden="true">
          <font-awesome-icon icon="fa-brands fa-figma" />
        </span>
        <span class="preview-cta" aria-hidden="true">
          <font-awesome-icon icon="fa-solid fa-play" /> View prototype
        </span>
      </button>
    </div>
    <figcaption class="design-title">{{ title }}</figcaption>
  </figure>
</template>

<style scoped>
.design-card {
  display: flex;
  flex-direction: column;
  margin: 0;
  overflow: hidden;
  background-color: var(--accent-shade-light);
  border: 2px solid var(--neutral-shade);
  border-radius: 12px;
  box-shadow: 4px 4px var(--neutral-shade);
}

.design-frame {
  position: relative;
  aspect-ratio: 16 / 9;
  background-color: var(--surface-dark);
  border-bottom: 2px solid var(--neutral-shade);
}

.design-frame iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

/* ---- Preview (before loading) ---- */
.design-preview {
  position: absolute;
  inset: 0;
  display: block;
  width: 100%;
  padding: 0;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  background: none;
  cursor: pointer;
}

.preview-img,
.preview-placeholder {
  display: block;
  width: 100%;
  height: 100%;
}

.preview-img {
  object-fit: cover;
  /* Show the top of the design (header/hero); some thumbnails are tall pages. */
  object-position: top center;
}

.preview-placeholder {
  display: grid;
  place-items: center;
  font-size: 4rem;
  color: var(--accent-shade);
  background:
    radial-gradient(circle at 30% 25%, var(--primary-shade) 0, transparent 55%),
    var(--surface-dark);
}

.preview-cta {
  position: absolute;
  left: 50%;
  bottom: 14px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  white-space: nowrap;
  font-family: var(--font-bold);
  font-size: 0.95rem;
  color: var(--neutral-shade);
  background-color: var(--success-shade);
  border: 2px solid var(--neutral-shade);
  border-radius: 999px;
  box-shadow: 3px 3px var(--neutral-shade);
  transform: translateX(-50%);
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.design-preview:hover .preview-cta,
.design-preview:focus-visible .preview-cta {
  transform: translate(calc(-50% - 2px), -2px);
  box-shadow: 5px 5px var(--neutral-shade);
}

.design-preview:focus-visible {
  outline: 3px solid var(--caution-shade);
  outline-offset: -3px;
}

/* ---- Loading overlay (iframe created, not loaded yet) ---- */
.design-loading {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  color: var(--accent-shade-light);
  background-color: var(--surface-dark);
}

.spinner {
  width: 22px;
  height: 22px;
  border: 3px solid var(--accent-shade);
  border-right-color: transparent;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

/* ---- Caption ---- */
.design-title {
  padding: 8px 12px;
  font-family: var(--font-demi-bold);
  color: var(--neutral-shade);
}

@media (prefers-reduced-motion: reduce) {
  .preview-cta,
  .spinner {
    transition: none;
    animation: none;
  }
}
</style>
