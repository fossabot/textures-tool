<script setup lang="ts">
import { OutputTab } from "../enums/OutputTab";
import { useStore } from "../store";
import Panel from "./layout/Panel.vue";
import Empty from "./ui/Empty.vue";
import Key from "./ui/Key.vue";
import Tabs from "./ui/Tabs.vue";
import TabsButton from "./ui/TabsButton.vue";

const store = useStore();

const tabs = [
  {
    name: "Atlas",
    id: OutputTab.Atlas,
  },
  {
    name: "1x1",
    id: OutputTab.One,
  },
  {
    name: "3x3",
    id: OutputTab.Three,
  },
];
</script>

<template>
  <Panel>
    <template #header>
      <span>Output</span>
      <Tabs name="Select view">
        <TabsButton
          v-for="tab in tabs"
          :name="tab.name"
          :activeFunc="store.activeOutputTab === tab.id"
          :onClick="() => (store.activeOutputTab = tab.id)"
        />
      </Tabs>
    </template>

    <Empty v-if="store.images.length <= 0">Add image first.</Empty>
    <Empty v-else-if="store.rips.length <= 0">
      Add first rip using <Key>+</Key> button on the left.
    </Empty>
    <div v-else class="output__body">Here will be rips</div>
  </Panel>
</template>

<style lang="scss" scoped>
@use "../styles/var";

.output {
  &__body {
    height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
}
</style>
