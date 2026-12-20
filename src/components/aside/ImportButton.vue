<script setup lang="ts">
import { ref } from "vue";

import { fileType } from "../../helpers/format";
import { useStore } from "../../store";
import IconButton from "../ui/IconButton.vue";

const store = useStore();
const loading = ref<boolean>(false);
const fileInput = ref<HTMLInputElement | null>(null);

const chooseFile = () => {
  loading.value = true;
  if (fileInput.value) {
    fileInput.value.click();
  }
};

const handleFileUpload = (event: Event) => {
  const input = event.target as HTMLInputElement;
  const file = input.files?.[0];

  if (!file) {
    loading.value = false;
    return;
  }

  const reader = new FileReader();

  reader.onload = (e: ProgressEvent<FileReader>) => {
    try {
      const json = JSON.parse(e.target?.result as string);

      store.$state = json.state;
    } catch {
      window.alert("Wrong JSON format!");
    } finally {
      loading.value = false;
    }
  };

  reader.onerror = () => {
    window.alert("Error during file read!");
    loading.value = false;
  };

  reader.readAsText(file);

  // reset input
  input.value = "";
};
</script>

<template>
  <IconButton
    icon="load"
    title="Load project from file"
    @click="chooseFile"
    :disabled="loading"
  />
  <input
    ref="fileInput"
    class="import__input"
    type="file"
    :accept="`.json,` + fileType"
    @change="handleFileUpload"
  />
</template>

<style lang="scss" scoped>
.import {
  &__input {
    display: none;
  }
}
</style>
