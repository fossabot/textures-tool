<script setup lang="ts">
import { ref } from "vue";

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

  reader.onload = async () => {
    try {
      const data = reader.result as string;
      store.addImage({
        name: file.name ?? "image",
        width: 0,
        height: 0,
        data,
      });
    } catch (error) {
      window.alert("Error during image decoding!");
    } finally {
      loading.value = false;
    }
  };

  reader.onerror = () => {
    window.alert("Error during file read!");
    loading.value = false;
  };

  reader.readAsDataURL(file);

  // reset input
  input.value = "";
};
</script>

<template>
  <IconButton
    icon="add"
    title="Upload image"
    @click="chooseFile"
    :disabled="loading"
  />
  <input
    ref="fileInput"
    class="upload__input"
    type="file"
    accept="image/*"
    @change="handleFileUpload"
  />
</template>

<style lang="scss" scoped>
.upload {
  &__input {
    display: none;
  }
}
</style>
