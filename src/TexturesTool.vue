<script setup lang="ts">
import Aside from "./components/Aside.vue";
import Input from "./components/Input.vue";
import Container from "./components/layout/Container.vue";
import Output from "./components/Output.vue";
import Settings from "./components/Settings.vue";
import { installPinia } from "./pinia";

installPinia();
</script>

<template>
  <Container>
    <template #aside>
      <Aside />
    </template>
    <template #input>
      <Input />
    </template>
    <template #output>
      <Output />
    </template>
    <template #settings>
      <Settings />
    </template>
  </Container>
</template>
