<script lang="ts" setup>
const { name } = defineProps<{
  name: string;
  onClick: () => void;
  activeFunc: boolean;
}>();
</script>

<template>
  <button
    type="button"
    class="tab-button"
    :class="{ 'tab-button--active': activeFunc }"
    @click="onClick"
  >
    {{ name }}
  </button>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.tab-button {
  padding: 0.15rem 0.5rem;
  font-size: 0.85rem;
  background: var.$color-bg;
  color: var.$color-text;
  cursor: pointer;
  border: none;

  &--active {
    background: var.$color-text;
    color: var.$color-bg;
  }
}
</style>
