import { Component } from '@angular/core';
import { SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {
  constructor(public langService: LanguageService) {}

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }
}
