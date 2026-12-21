<script setup lang="ts">
import { SettingsTab } from "../enums/SettingsTab";
import { useStore } from "../store";
import Panel from "./layout/Panel.vue";
import Input from "./settings/Input.vue";
import Tabs from "./ui/Tabs.vue";
import TabsButton from "./ui/TabsButton.vue";

const store = useStore();

const tabs = [
  {
    name: "Atlas",
    id: SettingsTab.Atlas,
  },
];
</script>

<template>
  <Panel>
    <template #header>
      <span>Settings</span>
      <Tabs name="Setting tab">
        <TabsButton
          v-for="tab in tabs"
          :name="tab.name"
          :activeFunc="store.activeSettingsTab === tab.id"
          :onClick="() => (store.activeSettingsTab = tab.id)"
        />
      </Tabs>
    </template>

    <div
      v-if="store.activeSettingsTab === SettingsTab.Atlas"
      class="settings__body"
    >
      <Input
        name="atlasPadding"
        label="Padding"
        suffix="px"
        min="0"
        max="9999"
      />
    </div>
  </Panel>
</template>

<style lang="scss" scoped>
@use "../styles/var";

.settings {
  &__body {
    padding: var.$spacing;
  }
}
</style>
