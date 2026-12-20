<script setup lang="ts">
import Aside from "./components/Aside.vue";
import Input from "./components/Input.vue";
import Container from "./components/layout/Container.vue";
import Output from "./components/Output.vue";
import Settings from "./components/Settings.vue";
import { installPinia } from "./pinia";
import { fileDropped } from "./scripts/imageUpload";

installPinia();
</script>

<template>
  <Container v-cloak @drop.prevent="fileDropped" @dragover.prevent>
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
  <div id="temp-elements" style="display: none"></div>
</template>
