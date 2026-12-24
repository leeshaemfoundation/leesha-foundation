import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { FoundationEvent, NewsItem, SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { FoundationDataService } from '../../services/foundation-data.service';
import { ImageUploadService } from '../../services/image-upload.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  @ViewChild('eventsTrack') eventsTrack?: ElementRef<HTMLDivElement>;
  private autoSlideTimer?: ReturnType<typeof setInterval>;
  private isHovered = false;

  constructor(
    public langService: LanguageService,
    private dataService: FoundationDataService,
    private imageUpload: ImageUploadService
  ) {}

  ngOnInit(): void {
    this.autoSlideTimer = setInterval(() => {
      if (!this.isHovered) {
        this.slideEvents(1);
      }
    }, 3500);
  }

  ngOnDestroy(): void {
    if (this.autoSlideTimer) {
      clearInterval(this.autoSlideTimer);
    }
  }

  pauseAutoSlide(paused: boolean): void {
    this.isHovered = paused;
  }

  slideEvents(direction: -1 | 1): void {
    const el = this.eventsTrack?.nativeElement;
    if (!el) return;
    const step = 300;
    if (direction === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else if (direction === -1 && el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: 'smooth' });
    } else {
      el.scrollBy({ left: direction * step, behavior: 'smooth' });
    }
  }

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }

  get events(): Array<FoundationEvent & { imageUrl?: string }> {
    return this.dataService.getEvents(this.langService.currentLang);
  }

  get news(): Array<NewsItem & { docType?: string; attachmentUrl?: string }> {
    return this.dataService.getNewsAndLetters(this.langService.currentLang);
  }

  optimize(url: string | undefined): string {
    return this.imageUpload.optimizeUrl(url, 700);
  }

  get stats(): Array<{ value: string; label: string }> {
    if (this.langService.currentLang === 'te') {
      return this.content.stats;
    }
    const s = this.dataService.getWebsiteSettings();
    return [
      { value: s.stat1Value, label: s.stat1Label },
      { value: s.stat2Value, label: s.stat2Label },
      { value: s.stat3Value, label: s.stat3Label },
      { value: s.stat4Value, label: s.stat4Label }
    ];
  }
}
