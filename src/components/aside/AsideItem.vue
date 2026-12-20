<script lang="ts" setup>
import IconButton from "../ui/IconButton.vue";

const { name, active, activeFunc, removeFunc } = defineProps<{
  name: string;
  active: boolean;
  activeFunc: () => void;
  removeFunc: () => void;
}>();
</script>

<template>
  <div
    @click="activeFunc"
    class="aside-item"
    :class="{ 'aside-item--active': active }"
  >
    <div>
      <div class="aside-item__name">{{ name }}</div>
      <small>200 x 200</small>
    </div>
    <div>
      <IconButton icon="remove" title="Remove" @click="removeFunc" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.aside-item {
  border: 1px solid var.$color-gray-light;
  margin-top: 0.25rem;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.15rem 0.5rem;

  &--active {
    border: 1px solid var.$color-text !important;
  }

  &:hover {
    border: 1px solid var.$color-gray;
  }

  &__name {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
