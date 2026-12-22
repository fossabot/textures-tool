<script setup lang="ts">
import { useStore } from "../store";
import InputCanvas from "./canvas/InputCanvas.vue";
import Panel from "./layout/Panel.vue";
import Button from "./ui/Button.vue";
import Empty from "./ui/Empty.vue";
import Key from "./ui/Key.vue";

const store = useStore();

const onScroll = (event: WheelEvent) => {
  const zoom = store.inputPanelZoom * Math.exp(-event.deltaY * 0.001);
  store.inputPanelZoom = Math.max(0.1, Math.min(5, zoom));
};
</script>

<template>
  <Panel @wheel="onScroll">
    <template #header>
      <span>Input</span>
      <Button>Fit View</Button>
    </template>

    <Empty v-if="store.images.length <= 0">
      Add images using the <Key>+</Key> button on the left or drop them
      anywhere.
    </Empty>
    <div v-else class="input__body">
      <InputCanvas />
    </div>

    <template #footer>
      <div>Zoom: {{ (store.inputPanelZoom * 100).toFixed(0) }}%</div>
    </template>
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
