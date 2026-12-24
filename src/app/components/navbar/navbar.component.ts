import { Component, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { AppLanguage, LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent {
  mobileMenuOpen = false;
  isScrolled = false;

  constructor(public langService: LanguageService, private router: Router) {}

  @HostListener('window:scroll')
  onScroll(): void {
    this.isScrolled = window.scrollY > 24;
  }

  get isHome(): boolean {
    return this.router.url === '/' || this.router.url === '';
  }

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
