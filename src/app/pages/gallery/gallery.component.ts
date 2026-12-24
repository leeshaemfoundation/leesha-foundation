import { Component, HostListener } from '@angular/core';
import { GalleryItem, SITE_CONTENT, SiteContent } from '../../data/foundation-data';
import { FoundationDataService } from '../../services/foundation-data.service';
import { ImageUploadService } from '../../services/image-upload.service';
import { LanguageService } from '../../services/language.service';

export interface GallerySection {
  id: string;
  title: string;
  subtitle?: string;
  eventId?: string;
  photos: Array<GalleryItem & { imageUrl?: string }>;
}

@Component({
  selector: 'app-gallery',
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss']
})
export class GalleryComponent {
  selectedCategory = 'All';
  lightboxIndex: number | null = null;
  zoomScale = 1;

  constructor(
    public langService: LanguageService,
    private dataService: FoundationDataService,
    private imageUpload: ImageUploadService
  ) {}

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

  get categories(): string[] {
    const cats = new Set<string>(['All']);
    for (const item of this.items) {
      if (item.category) cats.add(item.category);
    }
    return Array.from(cats);
  }

  get items(): Array<GalleryItem & { imageUrl?: string; eventId?: string }> {
    const lang = this.langService.currentLang;
    const custom = this.dataService.getCustomGallery().map((g) => ({
      id: g.id,
      title: lang === 'te' && g.titleTe ? g.titleTe : g.titleEn,
      category: g.category,
      caption: lang === 'te' && g.captionTe ? g.captionTe : g.captionEn,
      imageUrl: g.imageUrl,
      eventId: g.eventId
    }));
    return [...custom, ...SITE_CONTENT[lang].gallery];
  }

  get filteredItems(): Array<GalleryItem & { imageUrl?: string; eventId?: string }> {
    if (this.selectedCategory === 'All') {
      return this.items;
    }
    return this.items.filter((i) => i.category === this.selectedCategory);
  }

  get sections(): GallerySection[] {
    const lang = this.langService.currentLang;
    const events = this.dataService.getEvents(lang);
    const mapByGroup = new Map<string, GallerySection>();

    for (const item of this.filteredItems) {
      if (item.eventId) {
        const evt = events.find((e) => e.id === item.eventId);
        const groupKey = `evt-${item.eventId}`;
        if (!mapByGroup.has(groupKey)) {
          mapByGroup.set(groupKey, {
            id: groupKey,
            title: evt ? evt.title : item.title,
            subtitle: evt ? `${evt.date} • ${evt.location}` : item.category,
            eventId: item.eventId,
            photos: []
          });
        }
        mapByGroup.get(groupKey)!.photos.push(item);
      } else {
        const groupKey = `cat-${item.category}`;
        if (!mapByGroup.has(groupKey)) {
          mapByGroup.set(groupKey, {
            id: groupKey,
            title: item.category,
            photos: []
          });
        }
        mapByGroup.get(groupKey)!.photos.push(item);
      }
    }

    return Array.from(mapByGroup.values());
  }

  get photoItems(): Array<GalleryItem & { imageUrl?: string }> {
    return this.filteredItems.filter((i) => !!i.imageUrl);
  }

  setCategory(cat: string): void {
    this.selectedCategory = cat;
  }

  optimize(url: string | undefined): string {
    return this.imageUpload.optimizeUrl(url, 600);
  }

  openLightbox(url: string | undefined): void {
    if (!url) return;
    const idx = this.photoItems.findIndex((i) => i.imageUrl === url);
    this.lightboxIndex = idx >= 0 ? idx : 0;
    this.zoomScale = 1;
  }

  closeLightbox(): void {
    this.lightboxIndex = null;
    this.zoomScale = 1;
  }

  prevPhoto(e: Event): void {
    e.stopPropagation();
    if (this.lightboxIndex === null || this.photoItems.length === 0) return;
    this.lightboxIndex = (this.lightboxIndex - 1 + this.photoItems.length) % this.photoItems.length;
    this.zoomScale = 1;
  }

  nextPhoto(e: Event): void {
    e.stopPropagation();
    if (this.lightboxIndex === null || this.photoItems.length === 0) return;
    this.lightboxIndex = (this.lightboxIndex + 1) % this.photoItems.length;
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
