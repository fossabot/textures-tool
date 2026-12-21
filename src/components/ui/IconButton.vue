<script lang="ts" setup>
const { disabled = false } = defineProps<{
  icon: string;
  title: string;
  disabled?: boolean;
}>();
</script>

<template>
  <button class="icon-button" :title="title" :disabled="disabled">
    <img :src="`/tools-icons/${icon}.svg`" />
  </button>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.icon-button {
  background: none;
  border: none;
  height: 2.1em;
  width: 2.1em;
  display: inline-flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;

  &:hover {
    background: var.$color-gray-light;
  }

  &:disabled {
    cursor: not-allowed;

    img {
      filter: opacity(0.3);
    }
  }

  img {
    height: 1.9em;
    width: 1.9em;
  }
}
</style>
