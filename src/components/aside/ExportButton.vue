<script setup lang="ts">
import { fileType, formatVer, openWith } from "../../helpers/format";
import { useStore } from "../../store";
import IconButton from "../ui/IconButton.vue";

const store = useStore();

const exportStore = () => {
  const json = JSON.stringify({
    openWith: openWith,
    formatVer: formatVer,
    state: store.$state,
  });

  const blob = new Blob([json], { type: fileType });

  const date = new Date().toISOString();
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "textures-" + date + ".json";
  link.click();

  URL.revokeObjectURL(url);
};
</script>

<template>
  <IconButton icon="save" title="Save project to file" @click="exportStore" />
</template>
