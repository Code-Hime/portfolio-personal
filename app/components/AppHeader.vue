<script setup lang="ts">
// Desktop vs. mobile nav is switched with a CSS media query (see styles) rather than
// useMediaQuery, so the server-rendered HTML is already correct for every screen size.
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
  /* Same width as the page content (see main.css), centered, with the logo and
     last link on its edges so the header lines up with the content below. */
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
