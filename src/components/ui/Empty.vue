<template>
  <div class="empty">
    <span>
      <slot />
    </span>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.empty {
  padding: 0 var.$spacing;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
