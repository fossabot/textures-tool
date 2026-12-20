import { defineStore } from "pinia";
import { ref } from "vue";

import { OutputTab } from "./enums/OutputTab";
import { SettingsTab } from "./enums/SettingsTab";
import { createId } from "./helpers/createId";
import type { Image } from "./interfaces/Image";
import type { Rip } from "./interfaces/Rip";

export const useStore = defineStore(
  "textures-tool",
  () => {
    const activeImageId = ref<number | null>(null);
    const activeRipId = ref<number | null>(null);

    const activeOutputTab = ref<OutputTab>(OutputTab.Atlas);
    const activeSettingsTab = ref<SettingsTab>(SettingsTab.Transform);

    const images = ref<Image[]>([]);
    const rips = ref<Rip[]>([]);

    const addImage = (image: Omit<Image, "id">) => {
      const id = createId(images);
      images.value.push({ id, ...image });
      activeImageId.value = id;
      activeRipId.value = null;
    };

    const removeImage = (id: number) => {
      rips.value.forEach((rip) => {
        if (rip.image_id === id) {
          removeRip(rip.id);
        }
      });
      images.value = images.value.filter((image) => image.id !== id);
    };

    const setActiveImage = (id: number) => {
      if (images.value.find((item) => item.id === id) !== undefined) {
        activeImageId.value = id;
        activeRipId.value =
          rips.value.find((rip) => rip.image_id === id)?.id ?? null;
      } else {
        activeImageId.value = null;
      }
    };

    const addRip = () => {
      if (activeImageId.value === null) {
        window.alert("Cannot add rip without active image.");
        return;
      }

      const id = createId(rips);
      rips.value.push({
        id,
        image_id: activeImageId.value,
        name: "Rip " + id,
      });
      activeRipId.value = id;
    };

    const removeRip = (id: number) => {
      rips.value = rips.value.filter((rip) => rip.id !== id);
    };

    const setActiveRip = (id: number) => {
      const rip = rips.value.find((item) => item.id === id);

      if (rip !== undefined) {
        activeRipId.value = id;
        activeImageId.value = rip.image_id;
      } else {
        activeRipId.value = null;
      }
    };

    return {
      // active elements
      activeImageId,
      activeRipId,

      // active tabs
      activeOutputTab,
      activeSettingsTab,

      // images
      images,
      addImage,
      removeImage,
      setActiveImage,

      // rips
      rips,
      addRip,
      removeRip,
      setActiveRip,
    };
  },
  {
    persist: true,
  },
);
