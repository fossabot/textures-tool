<script lang="ts" setup>
defineProps<{
  name: string;
  label: string;
  suffix?: string;
  min?: string;
  max?: string;
}>();
</script>

<template>
  <div class="input">
    <div>
      <label :for="name">{{ label }}</label>
    </div>
    <div>
      <input type="number" class="input__input" :min="min" :max="max" />
      <small class="input__suffix" v-if="suffix">{{ suffix }}</small>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.input {
  width: 100%;
  display: grid;
  grid-template-columns: 7em 1fr;
  margin-bottom: 1rem;

  &__input {
    border-radius: 0;
    border: 1px solid var.$color-gray;
    padding: 0.3rem 0.5rem;
    width: 4rem;
  }

  &__suffix {
    margin-left: 0.5rem;
    color: var.$color-gray-dark;
  }
}
</style>
