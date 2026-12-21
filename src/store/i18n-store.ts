import { setDateTimeLocale, AppLanguage } from "@saltbox/saltbox-frontend-common";
import { makeAutoObservable } from "mobx";

class I18NStore {
  currentLanguage: AppLanguage = AppLanguage.EN;

  constructor() {
    makeAutoObservable(this);

    setDateTimeLocale(this.currentLanguage);
  }

  setLanguage(language: AppLanguage) {
    this.currentLanguage = language;
    setDateTimeLocale(language);
  }
}

export const i18nStore = new I18NStore();
