<script setup lang="ts">
import { OutputTab } from "../enums/OutputTab";
import { useStore } from "../store";
import PanelHeader from "./layout/PanelHeader.vue";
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
  <div class="output">
    <PanelHeader>
      <span>Output</span>
      <Tabs name="Select view">
        <TabsButton
          v-for="tab in tabs"
          :name="tab.name"
          :activeFunc="store.activeOutputTab === tab.id"
          :onClick="() => (store.activeOutputTab = tab.id)"
        />
      </Tabs>
    </PanelHeader>
  </div>
</template>
