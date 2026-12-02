<script setup lang="ts">
defineProps<{
  label: string
  value: string
}>()
</script>

<template>
  <!-- Label sits as a small caption above the value inside the pill, so the
       value gets the full row width instead of sharing it with the label. -->
  <div class="detail-row">
    <div class="label">{{ label }}</div>
    <div class="value">{{ value }}</div>
  </div>
</template>

<style scoped>
.detail-row {
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding: 4px 12px 6px;
  background-color: var(--section-raised, var(--accent-shade-light));
  border-radius: 12px;
  text-align: left;
}

.label {
  /* Small caption text: extra-bold face + dark purple keeps it legible on
     phones (mid purple on the light pill was ~4:1 contrast). */
  font-family: var(--font-extra-bold);
  font-size: 0.75rem;
  line-height: 1.1;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: var(--section-caption, var(--primary-shade-dark));
}

.value {
  font-family: var(--font-light);
  line-height: 1.25;
  /* If a value ever does wrap, keep the lines evenly balanced. */
  text-wrap: balance;
}
</style>
