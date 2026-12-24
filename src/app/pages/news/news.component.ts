import { Component } from '@angular/core';
import { NewsItem, SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { FoundationDataService } from '../../services/foundation-data.service';
import { ImageUploadService } from '../../services/image-upload.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.scss']
})
export class NewsComponent {
  constructor(
    public langService: LanguageService,
    private dataService: FoundationDataService,
    private imageUpload: ImageUploadService
  ) {}

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }

  get newsItems(): Array<NewsItem & { docType?: string; attachmentUrl?: string }> {
    return this.dataService.getNewsAndLetters(this.langService.currentLang);
  }

  optimize(url: string | undefined): string {
    return this.imageUpload.optimizeUrl(url, 700);
  }
}
