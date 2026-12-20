<script lang="ts" setup>
const { name } = defineProps<{
  name: string;
}>();
</script>

<template>
  <div class="aside-header">
    <div>{{ name }}</div>
    <hr />
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.aside-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: var.$color-gray-dark;
  gap: 0.75rem;
  margin-top: var.$spacing;

  hr {
    width: 100%;
    border: none;
    border-bottom: 1px solid var.$color-gray-light;
  }
}
</style>
