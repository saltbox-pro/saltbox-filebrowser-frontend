import { makeObservable, observable, type ObservableMap } from "mobx";

export interface EnvInterface {
  /** Хост отдаёт null, если у сервиса нет WebSocket-эндпоинта. */
  ws_server_url?: string | null;
  api_base_path: string;
}

export class EnvStore {
  @observable isLoading: boolean;
  /** Discovery может прислать env: null (бэкенд: env: ServiceFrontendEnv | None). */
  @observable services: ObservableMap<string, EnvInterface | null>;
  @observable error: Error | undefined;

  constructor() {
    makeObservable(this);
    this.isLoading = false;
    this.services = observable.map();
  }
}

export const envStore = new EnvStore();
