<script lang="ts" setup>
import { ref, watch } from "vue";

import { gridPattern } from "../../scripts/canvas/gridPattern";
import { useStore } from "../../store";
import Canvas from "./Canvas.vue";

const store = useStore();

const canvas = ref<InstanceType<typeof Canvas>>();

const draw = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
  const pattern = gridPattern(ctx, store.outputPanelZoom);
  ctx.fillStyle = pattern;
  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
};

watch(
  () => store.outputPanelZoom,
  () => canvas.value?.render(),
);
</script>

<template>
  <Canvas ref="canvas" :draw="draw" />
</template>
