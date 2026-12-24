import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type AppLanguage = 'en' | 'te';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly storageKey = 'lef_language';
  private readonly langSubject = new BehaviorSubject<AppLanguage>(this.getInitialLanguage());

  readonly lang$ = this.langSubject.asObservable();

  get currentLang(): AppLanguage {
    return this.langSubject.value;
  }

  setLanguage(lang: AppLanguage): void {
    this.langSubject.next(lang);
    try {
      localStorage.setItem(this.storageKey, lang);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }

  private getInitialLanguage(): AppLanguage {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (saved === 'te' || saved === 'en') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    return 'en';
  }
}
