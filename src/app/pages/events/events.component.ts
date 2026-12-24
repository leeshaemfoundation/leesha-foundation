import { Component } from '@angular/core';
import { FoundationEvent, SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { FoundationDataService } from '../../services/foundation-data.service';
import { ImageUploadService } from '../../services/image-upload.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-events',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss']
})
export class EventsComponent {
  statusFilter: 'All' | 'Upcoming' | 'Recent' = 'All';

  constructor(
    public langService: LanguageService,
    private dataService: FoundationDataService,
    private imageUpload: ImageUploadService
  ) {}

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }

  get events(): Array<FoundationEvent & { imageUrl?: string }> {
    const all = this.dataService.getEvents(this.langService.currentLang);
    if (this.statusFilter === 'All') {
      return all;
    }
    return all.filter((e) => e.statusKey === this.statusFilter);
  }

  setFilter(filter: 'All' | 'Upcoming' | 'Recent'): void {
    this.statusFilter = filter;
  }

  optimize(url: string | undefined): string {
    return this.imageUpload.optimizeUrl(url, 700);
  }
}
