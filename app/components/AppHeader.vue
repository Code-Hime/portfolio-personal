<script setup lang="ts">
const { closeNav } = useNavigation()

function closeSidebarPanel() {
  closeNav()
}
</script>

<template>
  <header>
    <nav class="nav-group">
      <div class="accent-text nav-logo">
        <NuxtLink class="logo" to="/about">{{ PROFILE.name }}</NuxtLink>
      </div>
      <MobileNav class="nav-mobile-toggle" />
      <div class="nav-desktop-links">
        <NavLinks />
      </div>
    </nav>

    <SidebarNav>
      <div class="sidebar-panel-nav">
        <NavLinks variant="sidebar" @link-click="closeSidebarPanel" />
      </div>
    </SidebarNav>
  </header>
</template>

<style scoped>
.nav-group {
  display: flex;
  flex-direction: row;
  gap: 2em;
  font-family: var(--font-thin);
  font-size: 1.4rem;
  justify-content: space-between;
  width: var(--content-width);
  max-width: var(--content-max-width);
  margin: 0 auto;
  text-transform: uppercase;
}

.logo {
  position: relative;
  white-space: nowrap;
  text-decoration: none;
  color: var(--primary-text-shade);
}

.logo:hover,
.logo:focus {
  color: var(--caution-shade);
}

.nav-desktop-links {
  display: contents;
}

.nav-mobile-toggle {
  display: none;
  margin-left: auto;
}

@media (max-width: 756px) {
  .nav-group {
    gap: 1rem;
  }

  .nav-logo {
    font-size: 1.8rem;
    align-self: center;
  }

  .nav-desktop-links {
    display: none;
  }

  .nav-mobile-toggle {
    display: block;
  }
}

div.sidebar-panel-nav {
  display: flex;
  flex-direction: column;
  gap: 20px;
  height: 100%;
  justify-content: center;
  list-style-type: none;
}
</style>
