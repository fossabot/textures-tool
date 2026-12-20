import type { Ref } from "vue";

export const createId = (collection: Ref<{ id: number }[]>) => {
  const last = collection.value[collection.value.length - 1];

  if (last?.id !== undefined) {
    return last.id + 1;
  }

  return 1;
};
