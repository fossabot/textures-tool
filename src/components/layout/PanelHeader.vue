<template>
  <div class="panel-header">
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.panel-header {
  position: sticky;
  padding: 0 0.5rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
</style>
