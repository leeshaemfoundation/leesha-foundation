import { Component, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { FoundationEvent, GalleryItem, SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { FoundationDataService } from '../../services/foundation-data.service';
import { ImageUploadService } from '../../services/image-upload.service';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.scss']
})
export class EventDetailComponent implements OnInit {
  eventId = '';
  lightboxIndex: number | null = null;
  zoomScale = 1;

  constructor(
    private route: ActivatedRoute,
    private dataService: FoundationDataService,
    private imageUpload: ImageUploadService,
    public langService: LanguageService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      this.eventId = params.get('id') || '';
    });
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.lightboxIndex === null) return;
    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      this.nextPhoto(event);
    } else if (event.key === 'ArrowLeft') {
      this.prevPhoto(event);
    } else if (event.key === '+' || event.key === '=') {
      this.zoomIn(event);
    } else if (event.key === '-') {
      this.zoomOut(event);
    }
  }

  get content(): SiteContent {
    return SITE_CONTENT[this.langService.currentLang];
  }

  get event(): (FoundationEvent & { imageUrl?: string }) | undefined {
    return this.dataService.getEventById(this.eventId, this.langService.currentLang);
  }

  get eventPhotos(): Array<GalleryItem & { imageUrl?: string }> {
    return this.dataService.getPhotosForEvent(this.eventId, this.langService.currentLang);
  }

  get allImages(): Array<{ url: string; title: string }> {
    const list: Array<{ url: string; title: string }> = [];
    if (this.event?.imageUrl) {
      list.push({ url: this.event.imageUrl, title: this.event.title });
    }
    for (const p of this.eventPhotos) {
      if (p.imageUrl) {
        list.push({ url: p.imageUrl, title: p.title });
      }
    }
    return list;
  }

  optimize(url: string | undefined, width = 900): string {
    return this.imageUpload.optimizeUrl(url, width);
  }

  openLightboxByUrl(url: string | undefined): void {
    if (!url) return;
    const idx = this.allImages.findIndex((i) => i.url === url);
    this.lightboxIndex = idx >= 0 ? idx : 0;
    this.zoomScale = 1;
  }

  closeLightbox(): void {
    this.lightboxIndex = null;
    this.zoomScale = 1;
  }

  prevPhoto(e: Event): void {
    e.stopPropagation();
    if (this.lightboxIndex === null || this.allImages.length === 0) return;
    this.lightboxIndex = (this.lightboxIndex - 1 + this.allImages.length) % this.allImages.length;
    this.zoomScale = 1;
  }

  nextPhoto(e: Event): void {
    e.stopPropagation();
    if (this.lightboxIndex === null || this.allImages.length === 0) return;
    this.lightboxIndex = (this.lightboxIndex + 1) % this.allImages.length;
    this.zoomScale = 1;
  }

  zoomIn(e: Event): void {
    e.stopPropagation();
    this.zoomScale = Math.min(3, +(this.zoomScale + 0.35).toFixed(2));
  }

  zoomOut(e: Event): void {
    e.stopPropagation();
    this.zoomScale = Math.max(0.75, +(this.zoomScale - 0.35).toFixed(2));
  }

  resetZoom(e: Event): void {
    e.stopPropagation();
    this.zoomScale = 1;
  }

  toggleZoom(e: Event): void {
    e.stopPropagation();
    this.zoomScale = this.zoomScale > 1 ? 1 : 1.75;
  }

  onWheel(e: WheelEvent): void {
    e.preventDefault();
    e.stopPropagation();
    if (e.deltaY < 0) {
      this.zoomIn(e);
    } else {
      this.zoomOut(e);
    }
  }
}
