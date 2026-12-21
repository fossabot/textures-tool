import type { Ref } from "vue";

export const createId = (collection: Ref<{ id: number }[]>): number => {
  const last = collection.value.at(-1);

  if (last?.id !== undefined) {
    return last.id + 1;
  }

  return 1;
};
