<script lang="ts" setup>
const {
  icon,
  title,
  disabled = false,
} = defineProps<{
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
  height: 1.75rem;
  width: 1.75rem;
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
    height: 1.5rem;
    width: 1.5rem;
  }
}
</style>
