import type { Ref } from "vue";

export const setActive = (
  id: number,
  activeRef: Ref<number | null>,
  collection: Ref<{ id: number }[]>,
) => {
  if (collection.value.find((item) => item.id === id) !== undefined) {
    activeRef.value = id;
  } else if (collection.value.length > 0) {
    activeRef.value = collection.value[collection.value.length - 1].id;
  } else {
    activeRef.value = null;
  }
};
