import { Component } from '@angular/core';
import { SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { FoundationDataService, WebsiteSettings } from '../../services/foundation-data.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  constructor(
    public langService: LanguageService,
    private dataService: FoundationDataService
  ) {}

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }

  get settings(): WebsiteSettings {
    return this.dataService.getWebsiteSettings();
  }
}
