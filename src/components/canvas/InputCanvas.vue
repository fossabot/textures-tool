<script lang="ts" setup>
import { onMounted, ref, watch } from "vue";

import type { CanvasImage } from "../../interfaces/Image";
import { drawGridPattern } from "../../scripts/canvas/drawGridPattern";
import { useStore } from "../../store";
import Canvas from "./Canvas.vue";

const store = useStore();

const canvas = ref<InstanceType<typeof Canvas>>();
const images = ref<CanvasImage[]>([]);

const draw = (canvas: HTMLCanvasElement, ctx: CanvasRenderingContext2D) => {
  drawGridPattern(ctx);

  for (const image of images.value) {
    ctx.drawImage(image.element, image.x, image.y);
  }
};

const loadImages = async (): Promise<void> => {
  images.value = [];

  for (const image of store.images) {
    const element = new Image();
    element.src = image.data;
    await element.decode();

    images.value.push({
      element,
      x: image.x,
      y: image.y,
    });
  }

  canvas.value?.render();
};

onMounted(() => loadImages());
watch(
  () => store.images.length,
  () => loadImages(),
);

watch(
  () => store.inputPanelZoom,
  () => canvas.value?.render(),
);
</script>

<template>
  <Canvas ref="canvas" :draw="draw" :zoom="store.inputPanelZoom" />
</template>
