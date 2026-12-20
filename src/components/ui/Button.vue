<template>
  <button class="button">
    <slot />
  </button>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.15rem 0.5rem;
  font-size: 0.85rem;
  background: var.$color-gray-light;
  border: none;
  color: var.$color-text;
  cursor: pointer;
  transition: 0.2s;

  &:hover:not(:disabled) {
    background: var.$color-gray;
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
}
</style>
