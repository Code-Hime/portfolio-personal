<script setup lang="ts"></script>

<template>
  <div class="page-header shadow-box">
    <slot></slot>
  </div>
</template>

<style scoped>
.page-header {
  /* Include the border in the width so the bar lines up with the content edges. */
  box-sizing: border-box;
  width: 100%;
  background-color: var(--success-shade);
  text-align: center;
  margin-bottom: 1rem;
}

:deep(div) {
  color: var(--neutral-shade);
  font-size: 2rem;
}
</style>
