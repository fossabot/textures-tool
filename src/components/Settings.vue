<script setup lang="ts">
import { SettingsTab } from "../enums/SettingsTab";
import { useStore } from "../store";
import PanelHeader from "./layout/PanelHeader.vue";
import Tabs from "./ui/Tabs.vue";
import TabsButton from "./ui/TabsButton.vue";

const store = useStore();

const tabs = [
  {
    name: "Transform",
    id: SettingsTab.Transform,
  },
  {
    name: "Colors",
    id: SettingsTab.Colors,
  },
  {
    name: "Seamless",
    id: SettingsTab.Seamless,
  },
  {
    name: "Atlas",
    id: SettingsTab.Atlas,
  },
];
</script>

<template>
  <div class="settings">
    <PanelHeader>
      <span>Settings</span>
      <Tabs name="Setting tab">
        <TabsButton
          v-for="tab in tabs"
          :name="tab.name"
          :activeFunc="store.activeSettingsTab === tab.id"
          :onClick="() => (store.activeSettingsTab = tab.id)"
        />
      </Tabs>
    </PanelHeader>
  </div>
</template>
