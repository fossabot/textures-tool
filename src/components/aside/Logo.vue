<script lang="ts" setup>
const { title } = defineProps<{
  title: string;
}>();
</script>

<template>
  <div class="logo">
    <a href="https://luriddream.com">Lurid Dream's</a>
    <h1>{{ title }}</h1>
  </div>
</template>

<style lang="scss" scoped>
@use "../../styles/var";

.logo {
  padding: var.$spacing;
  padding-bottom: 0;

  a {
    color: var.$color-text;
    text-decoration: none;
    font-size: small;

    &:hover {
      text-decoration: underline;
    }
  }

  h1 {
    margin: 0;
  }
}
</style>
