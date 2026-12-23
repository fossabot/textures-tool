<script lang="ts" setup>
import { ref, watch } from "vue";

import { drawGridPattern } from "../../scripts/canvas/drawGridPattern";
import { useStore } from "../../store";
import Canvas from "./Canvas.vue";

const store = useStore();

const canvas = ref<InstanceType<typeof Canvas>>();

const draw = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
  drawGridPattern(ctx);
};

watch(
  () => store.outputPanelZoom,
  () => canvas.value?.render(),
);
</script>

<template>
  <Canvas ref="canvas" :draw="draw" :zoom="store.outputPanelZoom" />
</template>
