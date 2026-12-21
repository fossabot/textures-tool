import { createPinia, setActivePinia } from "pinia";
import piniaPluginPersistedstate from "pinia-plugin-persistedstate";
import { getCurrentInstance } from "vue";

export const pinia = createPinia();
pinia.use(piniaPluginPersistedstate);

export const installPinia = (): void => {
  getCurrentInstance()?.appContext.app.use(pinia);
  setActivePinia(pinia);
};
