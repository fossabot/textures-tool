<template>
  <div class="panel">
    <div class="panel__header">
      <slot name="header" />
    </div>
    <div class="panel__body">
      <slot />
    </div>
    <div class="panel__footer">
      <slot name="footer" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.panel {
  height: 100%;
  display: grid;
  grid-template-rows: 2rem 1fr 1rem;

  &__header {
    position: sticky;
    padding: 0 0.5rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  &__body {
    overflow-y: auto;
  }

  &__footer {
    color: var.$color-gray-dark;
    font-size: small;
    padding: 0 0.5rem;
  }
}
</style>
