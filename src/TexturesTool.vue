<script setup lang="ts">
import Aside from "./components/Aside.vue";
import InputPanel from "./components/InputPanel.vue";
import Container from "./components/layout/Container.vue";
import OutputPanel from "./components/OutputPanel.vue";
import SettingsPanel from "./components/SettingsPanel.vue";
import { installPinia } from "./pinia";
import { fileDropped } from "./scripts/addImage";

installPinia();
</script>

<template>
  <Container v-cloak @drop.prevent="fileDropped" @dragover.prevent>
    <template #aside>
      <Aside />
    </template>
    <template #input>
      <InputPanel />
    </template>
    <template #output>
      <OutputPanel />
    </template>
    <template #settings>
      <SettingsPanel />
    </template>
  </Container>
  <div id="temp-elements" style="display: none"></div>
</template>
