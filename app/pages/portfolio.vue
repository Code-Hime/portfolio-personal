<script setup lang="ts">
definePageMeta({ layout: 'default' })
useSeoMeta({
  title: `Portfolio | ${PROFILE.name}`,
  description: 'Development and design work by Lauren Doss.',
})

const currentSelection = ref<string>('')

function updateCurrentSelection(type: string) {
  currentSelection.value = currentSelection.value === type ? '' : type
}
</script>

<template>
  <section class="portfolio">
    <PageHeader>
      <div>Portfolio</div>
    </PageHeader>
    <div class="portfolio-header">
      <div class="header-text">Explore my work as a </div>
      <div class="work-btn-grp">
        <AppButton variant="accent" :active="currentSelection === 'dev'" class="work-btn" @click="updateCurrentSelection('dev')">Developer</AppButton>
        <AppButton :active="currentSelection === 'design'" class="work-btn" @click="updateCurrentSelection('design')">Designer</AppButton>
      </div>
    </div>
    <div v-if="currentSelection !== ''" class="portfolio-body">
      <div v-if="currentSelection === 'dev'" class="dev-work work-container">
        <Card
          v-for="project in PROJECTS"
          :key="project.projectName"
          :project-name="project.projectName"
          :image-url="project.imageUrl"
          :image-alt-text="project.imageAltText"
          :desc-text="project.descText"
          :role-text="project.roleText"
        />
      </div>
      <div v-if="currentSelection === 'design'" class="design-work work-container">
        <DesignEmbed
          v-for="design in DESIGNS"
          :key="design.title"
          :title="design.title"
          :embed-url="design.embedUrl"
          :preview-image="design.previewImage"
        />
      </div>
    </div>
    <div class="portfolio-footer footer">
      <Footer>
        <p>Always more in the works! Like what you see?</p>
        <NuxtLink to="/contact">Let me know...</NuxtLink>
      </Footer>
    </div>
  </section>
</template>

<style scoped>
.portfolio-header {
  display: flex;
  flex-wrap: wrap;
  gap: 1.2rem;
  justify-content: center;
  align-items: center;
  width: 100%;
}

.portfolio-body {
  width: 100%;
  flex-basis: 250px;
  margin-top: 1.2rem;
}

.header-text {
  font-size: 1.6rem;
} 

.work-btn {
  font-size: 1.4rem;
  flex-basis: 200px;
  flex-grow: 2;
  transition: transform 0.15s ease, box-shadow 0.15s ease, border-color 0.25s;
}

/* Same hover as the design cards' "View prototype" pill: lift up-left 2px and
   grow the drop shadow by 2px (instead of the default shadow-off "press"). */
.work-btn:hover,
.work-btn:focus-visible {
  transform: translate(-2px, -2px);
}

.work-btn.accent-btn:hover,
.work-btn.accent-btn:focus-visible {
  box-shadow: 6px 6px var(--neutral-shade);
}

.work-btn:not(.accent-btn):hover,
.work-btn:not(.accent-btn):focus-visible {
  box-shadow: 6px 6px var(--accent-shade);
}

@media (prefers-reduced-motion: reduce) {
  .work-btn {
    transition: none;
  }

  .work-btn:hover,
  .work-btn:focus-visible {
    transform: none;
  }
}

.work-btn-grp {
  width: 100%;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
  align-content: center;
}

.dev-work {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Click-to-load design cards: two columns when there's room, otherwise one. */
.design-work {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
  gap: 1.2rem;
  margin-top: 1rem;
}
</style>
