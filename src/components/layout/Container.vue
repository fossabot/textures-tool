<template>
  <div class="container">
    <div class="container__aside">
      <slot name="aside" />
    </div>
    <div class="container__input">
      <slot name="input" />
    </div>
    <div class="container__output">
      <slot name="output" />
    </div>
    <div class="container__settings">
      <slot name="settings" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.container {
  user-select: none;
  background: var.$color-gray-light;
  height: 100%;
  gap: 1px;
  display: grid;
  grid-template-columns: var.$menu-width 1fr 1.3fr;
  grid-template-rows: 1.75fr 1fr;
  grid-template-areas:
    "aside input output"
    "aside input settings";

  &__aside {
    grid-area: aside;
    background: var.$color-bg;
  }

  &__input {
    grid-area: input;
    background: var.$color-bg;
  }

  &__output {
    grid-area: output;
    background: var.$color-bg;
  }

  &__settings {
    grid-area: settings;
    background: var.$color-bg;
  }
}
</style>
