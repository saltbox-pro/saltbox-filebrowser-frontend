import type { HostAuthStore, PluginsStoreApi } from "@saltbox/saltbox-frontend-common";

class AppStore {
  authStore: HostAuthStore | null;
  pluginsStore: PluginsStoreApi | null;

  constructor() {
    this.authStore = null;
    this.pluginsStore = null;
  }

  init(authStore: HostAuthStore, pluginsStore: PluginsStoreApi) {
    this.authStore = authStore;
    this.pluginsStore = pluginsStore;
  }
}

export const appStore = new AppStore();
