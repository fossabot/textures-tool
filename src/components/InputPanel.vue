<script setup lang="ts">
import { useStore } from "../store";
import Panel from "./layout/Panel.vue";
import Button from "./ui/Button.vue";
import Empty from "./ui/Empty.vue";
import Key from "./ui/Key.vue";

const store = useStore();
</script>

<template>
  <Panel>
    <template #header>
      <span>Input</span>
      <Button>Fit View</Button>
    </template>

    <Empty v-if="store.images.length <= 0">
      Add images using the <Key>+</Key> button on the left or drop them
      anywhere.
    </Empty>
    <div v-else class="input__body">Here will be images</div>
  </Panel>
</template>

<style lang="scss" scoped>
@use "../styles/var";

.input {
  &__body {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
