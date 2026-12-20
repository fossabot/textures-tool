<template>
  <div class="tabs">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.tabs {
  display: flex;
  gap: 1px;
  padding: 1px;
  background: var.$color-gray-light;
}
</style>
