import { Component } from '@angular/core';
import { SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { AppLanguage, LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  mobileMenuOpen = false;

  constructor(public langService: LanguageService) {}

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }

  get currentLang(): AppLanguage {
    return this.langService.currentLang;
  }

  setLang(lang: AppLanguage): void {
    this.langService.setLanguage(lang);
  }

  toggleMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  closeMenu(): void {
    this.mobileMenuOpen = false;
  }
}
