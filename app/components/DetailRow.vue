<script setup lang="ts">
defineProps<{
  label: string
  value: string
}>()
</script>

<template>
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
  text-wrap: balance;
}
</style>
