<script setup lang="ts">
import { useStore } from "../store";
import Panel from "./layout/Panel.vue";
import Button from "./ui/Button.vue";

const store = useStore();
</script>

<template>
  <Panel>
    <template #header>
      <span>Input</span>
      <Button>Fit View</Button>
    </template>

    <div v-if="store.images.length <= 0" class="input__empty">
      Upload or drop image here.
    </div>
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

  &__empty {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
