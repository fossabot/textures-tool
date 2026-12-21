<template>
  <div class="key">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.key {
  border: 1px solid var.$color-gray;
  border-radius: 0.2rem;
  height: 0.85rem;
  padding: 0 0.15rem;
  margin: 0 0.15rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
