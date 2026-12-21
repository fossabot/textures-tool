<script setup lang="ts">
import { addImage } from "../scripts/addImage";
import { exportProject, importProject } from "../scripts/project";
import { useStore } from "../store";
import AsideHeader from "./aside/AsideHeader.vue";
import AsideItem from "./aside/AsideItem.vue";
import Logo from "./aside/Logo.vue";
import IconButton from "./ui/IconButton.vue";

const store = useStore();
</script>

<template>
  <div class="aside">
    <Logo title="Textures Tool" />
    <div class="aside__buttons">
      <div>
        <IconButton icon="undo" title="Undo" disabled />
        <IconButton icon="rendo" title="Rendo" disabled />
      </div>
      <div>
        <IconButton
          icon="load"
          title="Load project from file"
          @click="importProject"
        />
        <IconButton
          icon="save"
          title="Save project to file"
          @click="exportProject"
        />
      </div>
    </div>
    <div class="aside__body">
      <AsideHeader name="Images">
        <IconButton icon="add" title="Add image" @click="addImage" />
      </AsideHeader>
      <AsideItem
        v-for="image in store.images"
        :name="image.name"
        :height="image.height"
        :width="image.width"
        :active="image.id === store.activeImageId"
        :activeFunc="() => store.setActiveImage(image.id)"
        :removeFunc="() => store.removeImage(image.id)"
      />
      <AsideHeader name="Rips">
        <IconButton
          icon="add"
          title="Add rip"
          :disabled="store.activeImageId === undefined"
          @click="store.addRip()"
        />
      </AsideHeader>
      <AsideItem
        v-for="rip in store.rips"
        :name="rip.name"
        :height="rip.height"
        :width="rip.width"
        :active="rip.id === store.activeRipId"
        :activeFunc="() => store.setActiveRip(rip.id)"
        :removeFunc="() => store.removeRip(rip.id)"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use "../styles/var";

.aside {
  height: 100%;
  overflow-x: auto;

  &__buttons {
    display: flex;
    justify-content: space-between;
    top: 0;
    position: sticky;
    background: var.$color-bg;
    padding: 1rem var.$spacing;
  }

  &__body {
    padding: var.$spacing;
    padding-top: 0;
  }
}
</style>
