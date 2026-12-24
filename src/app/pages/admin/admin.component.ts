import { Component, HostListener } from '@angular/core';
import { CONSTANTS } from '../../environments/constants';
import {
  CustomEventRecord,
  CustomGalleryRecord,
  CustomNewsLetterRecord,
  FoundationDataService,
  WebsiteSettings
} from '../../services/foundation-data.service';
import { ImageKitUploadResult, ImageUploadService } from '../../services/image-upload.service';
import { LoadingService } from '../../services/loading.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent {
  private readonly authStorageKey = 'lef_admin_auth';
  isAuthenticated = this.checkStoredAuth();
  loginForm = { username: '', password: '' };
  loginError = '';

  // Dashboard views: 'home' shows ONLY the 2 main cards; 'settings' and 'content' open dedicated pages
  activeView: 'home' | 'settings' | 'content' = 'home';

  // Inside Content & Media: 'existing' vs 'upload'
  contentTab: 'existing' | 'upload' = 'existing';
  existingType: 'events' | 'gallery' | 'news' = 'events';
  uploadType: 'event' | 'gallery' | 'news' = 'event';

  selectedEventDetail: CustomEventRecord | null = null;
  editingEventId: string | null = null;
  previewList: Array<{ url: string; title: string }> = [];
  previewIndex: number | null = null;
  zoomScale = 1;

  uploadMessage = '';
  uploadError = '';
  isUploading = false;
  uploadProgress = {
    active: false,
    current: 0,
    total: 0,
    percent: 0
  };

  settingsForm: WebsiteSettings;

  eventForm = {
    titleEn: '',
    titleTe: '',
    date: new Date().toISOString().slice(0, 10),
    location: '',
    statusKey: 'Upcoming' as 'Recent' | 'Upcoming',
    summaryEn: '',
    summaryTe: '',
    imageUrl: '',
    imagekitFileId: '',
    isPublished: false
  };

  pendingEventPhotos: ImageKitUploadResult[] = [];

  galleryForm = {
    titleEn: '',
    titleTe: '',
    category: 'Women Empowerment',
    captionEn: '',
    captionTe: '',
    eventId: ''
  };
  pendingGalleryPhotos: ImageKitUploadResult[] = [];

  newsForm = {
    docType: 'Official Letter' as 'News' | 'Official Letter' | 'Press Release',
    titleEn: '',
    titleTe: '',
    date: new Date().toISOString().slice(0, 10),
    source: 'LEESHA EMPOWERMENT FOUNDATION',
    summaryEn: '',
    summaryTe: '',
    attachmentUrl: '',
    imagekitFileId: ''
  };

  constructor(
    private dataService: FoundationDataService,
    private imageUpload: ImageUploadService,
    private loadingService: LoadingService
  ) {
    this.settingsForm = { ...this.dataService.getWebsiteSettings() };
  }

  login(): void {
    const u = this.loginForm.username.trim();
    const p = this.loginForm.password;
    if (u === CONSTANTS.admin.username && p === CONSTANTS.admin.password) {
      this.isAuthenticated = true;
      this.loginError = '';
      this.loginForm = { username: '', password: '' };
      try {
        sessionStorage.setItem(this.authStorageKey, 'true');
      } catch {
        // Ignore storage errors
      }
    } else {
      this.loginError = 'Invalid username or password.';
    }
  }

  logout(): void {
    this.isAuthenticated = false;
    try {
      sessionStorage.removeItem(this.authStorageKey);
    } catch {
      // Ignore storage errors
    }
  }

  private checkStoredAuth(): boolean {
    try {
      return sessionStorage.getItem(this.authStorageKey) === 'true';
    } catch {
      return false;
    }
  }

  get customEvents(): CustomEventRecord[] {
    return this.dataService.getCustomEvents();
  }

  get customGallery(): CustomGalleryRecord[] {
    return this.dataService.getCustomGallery();
  }

  get customNewsLetters(): CustomNewsLetterRecord[] {
    return this.dataService.getCustomNewsLetters();
  }

  getPhotosForEvent(eventId: string): CustomGalleryRecord[] {
    return this.customGallery.filter((g) => g.eventId === eventId);
  }

  optimize(url: string | undefined, width = 400): string {
    return this.imageUpload.optimizeUrl(url, width);
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.previewIndex === null) return;
    if (event.key === 'Escape') {
      this.closePreview();
    } else if (event.key === 'ArrowRight') {
      this.nextPreview(event);
    } else if (event.key === 'ArrowLeft') {
      this.prevPreview(event);
    } else if (event.key === '+' || event.key === '=') {
      this.zoomIn(event);
    } else if (event.key === '-') {
      this.zoomOut(event);
    }
  }

  openPreview(
    url: string | undefined,
    title = '',
    photos?: CustomGalleryRecord[]
  ): void {
    if (!url) return;
    const source = photos || this.customGallery;
    this.previewList = source
      .filter((p) => !!p.imageUrl)
      .map((p) => ({ url: p.imageUrl, title: p.titleEn }));
    const idx = this.previewList.findIndex((p) => p.url === url);
    if (idx === -1) {
      this.previewList = [{ url, title }];
      this.previewIndex = 0;
    } else {
      this.previewIndex = idx;
    }
    this.zoomScale = 1;
  }

  closePreview(): void {
    this.previewIndex = null;
    this.previewList = [];
    this.zoomScale = 1;
  }

  prevPreview(e: Event): void {
    e.stopPropagation();
    if (this.previewIndex === null || this.previewList.length === 0) return;
    this.previewIndex = (this.previewIndex - 1 + this.previewList.length) % this.previewList.length;
    this.zoomScale = 1;
  }

  nextPreview(e: Event): void {
    e.stopPropagation();
    if (this.previewIndex === null || this.previewList.length === 0) return;
    this.previewIndex = (this.previewIndex + 1) % this.previewList.length;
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

  onPreviewWheel(e: WheelEvent): void {
    e.preventDefault();
    e.stopPropagation();
    if (e.deltaY < 0) {
      this.zoomIn(e);
    } else {
      this.zoomOut(e);
    }
  }

  openView(view: 'home' | 'settings' | 'content'): void {
    this.activeView = view;
    this.uploadMessage = '';
    this.uploadError = '';
  }

  setContentTab(tab: 'existing' | 'upload'): void {
    this.contentTab = tab;
    this.selectedEventDetail = null;
    this.uploadMessage = '';
    this.uploadError = '';
  }

  saveSettings(): void {
    this.dataService.saveWebsiteSettings({ ...this.settingsForm });
    this.uploadError = '';
    this.uploadMessage = 'Website settings saved and updated across the site!';
  }

  // --- COMPRESSED IMAGEKIT UPLOADS ---

  async onEventCoverSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const folder = this.imageUpload.buildFolderPath(
      '/leesha-foundation/events',
      this.eventForm.titleEn || 'event',
      this.eventForm.date
    );

    await this.runUpload(async () => {
      const res = await this.imageUpload.uploadFile(file, folder);
      this.eventForm.imageUrl = res.url;
      this.eventForm.imagekitFileId = res.fileId;
      this.uploadMessage = `Event cover photo uploaded to ImageKit (${folder})!`;
    });
    input.value = '';
  }

  async onEventMultiPhotosSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const folder = this.imageUpload.buildFolderPath(
      '/leesha-foundation/events',
      this.eventForm.titleEn || 'event',
      this.eventForm.date
    );

    const files = Array.from(input.files);
    await this.runMultiUpload(files.length, async () => {
      const results = await this.imageUpload.uploadMultiple(files, folder, (done, total) => {
        this.updateProgress(done, total);
      });
      this.pendingEventPhotos.push(...results);
      this.uploadMessage = `${results.length} photo(s) compressed & uploaded to ImageKit (${folder})!`;
    });
    input.value = '';
  }

  async onAddPhotosToExistingEvent(event: Event, targetEvent: CustomEventRecord): Promise<void> {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const folder = this.imageUpload.buildFolderPath(
      '/leesha-foundation/events',
      targetEvent.titleEn,
      targetEvent.date
    );

    const files = Array.from(input.files);
    await this.runMultiUpload(files.length, async () => {
      const results = await this.imageUpload.uploadMultiple(files, folder, (done, total) => {
        this.updateProgress(done, total);
      });
      for (let i = 0; i < results.length; i++) {
        const res = results[i];
        await new Promise<void>((resolve, reject) => {
          this.dataService
            .addGalleryItem({
              titleEn: `${targetEvent.titleEn} - Photo ${i + 1}`,
              titleTe: targetEvent.titleTe || '',
              category: 'Community Care',
              captionEn: targetEvent.summaryEn,
              captionTe: targetEvent.summaryTe || '',
              imageUrl: res.url,
              imagekitFileId: res.fileId,
              eventId: targetEvent.id
            })
            .subscribe({ next: () => resolve(), error: reject });
        });
      }
      this.uploadMessage = `Added ${results.length} photo(s) to "${targetEvent.titleEn}" in ${folder}!`;
    });
    input.value = '';
  }

  async onGalleryMultiSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    if (!input.files || input.files.length === 0) return;

    const linkedEvent = this.customEvents.find((e) => e.id === this.galleryForm.eventId);
    const folder = linkedEvent
      ? this.imageUpload.buildFolderPath(
          '/leesha-foundation/events',
          linkedEvent.titleEn,
          linkedEvent.date
        )
      : this.imageUpload.buildFolderPath(
          '/leesha-foundation/gallery',
          this.galleryForm.titleEn || this.galleryForm.category
        );

    const files = Array.from(input.files);
    await this.runMultiUpload(files.length, async () => {
      const results = await this.imageUpload.uploadMultiple(files, folder, (done, total) => {
        this.updateProgress(done, total);
      });
      this.pendingGalleryPhotos.push(...results);
      this.uploadMessage = `${results.length} photo(s) uploaded to ${folder}! Click "Save Photos" below.`;
    });
    input.value = '';
  }

  async onNewsCoverSelected(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const folder = this.imageUpload.buildFolderPath(
      '/leesha-foundation/news-and-letters',
      this.newsForm.titleEn || this.newsForm.docType,
      this.newsForm.date
    );

    await this.runUpload(async () => {
      const res = await this.imageUpload.uploadFile(file, folder);
      this.newsForm.attachmentUrl = res.url;
      this.newsForm.imagekitFileId = res.fileId;
      this.uploadMessage = `Cover / letter image uploaded to ${folder}!`;
    });
    input.value = '';
  }

  private updateProgress(current: number, total: number): void {
    const percent = total > 0 ? Math.round((current / total) * 100) : 0;
    this.uploadProgress = { active: true, current, total, percent };
  }

  private async runMultiUpload(total: number, task: () => Promise<void>): Promise<void> {
    this.isUploading = true;
    this.uploadError = '';
    this.uploadMessage = '';
    this.updateProgress(0, total);
    try {
      await task();
    } catch (err: any) {
      this.uploadMessage = '';
      this.uploadError = err?.message || 'ImageKit upload failed.';
    } finally {
      this.isUploading = false;
      this.uploadProgress = { active: false, current: 0, total: 0, percent: 0 };
    }
  }

  private async runUpload(task: () => Promise<void>): Promise<void> {
    this.isUploading = true;
    this.uploadError = '';
    this.uploadMessage = 'Compressing & uploading to ImageKit...';
    this.loadingService.show();
    try {
      await task();
    } catch (err: any) {
      this.uploadMessage = '';
      this.uploadError = err?.message || 'ImageKit upload failed.';
    } finally {
      this.isUploading = false;
      this.loadingService.hide();
    }
  }

  // --- EVENT CRUD & PUBLISH ---

  openEventDetail(evt: CustomEventRecord): void {
    this.selectedEventDetail = { ...evt };
    this.uploadMessage = '';
    this.uploadError = '';
  }

  saveInlineEventEdit(evt: CustomEventRecord): void {
    if (!evt.titleEn.trim() || !evt.summaryEn.trim()) {
      this.uploadError = 'Title and Summary (English) are required.';
      return;
    }
    this.uploadError = '';
    this.loadingService.show();
    this.dataService.updateEvent(evt.id, evt).subscribe({
      next: () => {
        this.loadingService.hide();
        this.uploadMessage = `Saved changes to "${evt.titleEn}"!`;
      },
      error: (err) => {
        this.loadingService.hide();
        this.uploadError = err?.message || 'Failed to save changes.';
      }
    });
  }

  closeEventDetail(): void {
    this.selectedEventDetail = null;
  }

  editEvent(evt: CustomEventRecord): void {
    this.editingEventId = evt.id;
    this.selectedEventDetail = null;
    this.contentTab = 'upload';
    this.uploadType = 'event';
    this.eventForm = {
      titleEn: evt.titleEn,
      titleTe: evt.titleTe,
      date: evt.date,
      location: evt.location,
      statusKey: evt.statusKey,
      summaryEn: evt.summaryEn,
      summaryTe: evt.summaryTe,
      imageUrl: evt.imageUrl || '',
      imagekitFileId: evt.imagekitFileId || '',
      isPublished: evt.isPublished
    };
    this.pendingEventPhotos = [];
    this.uploadMessage = `Editing "${evt.titleEn}"`;
    this.uploadError = '';
  }

  cancelEditEvent(): void {
    this.editingEventId = null;
    this.resetEventForm();
    this.contentTab = 'existing';
  }

  saveEvent(publish: boolean): void {
    if (!this.eventForm.titleEn.trim() || !this.eventForm.summaryEn.trim()) {
      this.uploadError = 'Please enter Event Title (English) and Summary (English).';
      return;
    }
    this.uploadError = '';
    this.loadingService.show();

    const payload = { ...this.eventForm, isPublished: publish };

    if (this.editingEventId) {
      const targetId = this.editingEventId;
      this.dataService.updateEvent(targetId, payload).subscribe({
        next: async () => {
          await this.savePendingPhotosForEvent(targetId, payload.titleEn, payload.titleTe);
          this.loadingService.hide();
          this.editingEventId = null;
          this.resetEventForm();
          this.contentTab = 'existing';
          this.existingType = 'events';
          this.uploadMessage = publish
            ? 'Event updated and published to main website!'
            : 'Event updated as Draft.';
        },
        error: (err) => {
          this.loadingService.hide();
          this.uploadError = err?.message || 'Failed to update event.';
        }
      });
    } else {
      this.dataService.addEvent(payload).subscribe({
        next: async (newEventId) => {
          await this.savePendingPhotosForEvent(newEventId, payload.titleEn, payload.titleTe);
          this.loadingService.hide();
          this.resetEventForm();
          this.contentTab = 'existing';
          this.existingType = 'events';
          this.uploadMessage = publish
            ? 'Event created and published to main website!'
            : 'Event saved as Draft (only visible on main page after you click Publish).';
        },
        error: (err) => {
          this.loadingService.hide();
          this.uploadError = err?.message || 'Failed to save event.';
        }
      });
    }
  }

  private async savePendingPhotosForEvent(
    eventId: string,
    titleEn: string,
    titleTe: string
  ): Promise<void> {
    for (let i = 0; i < this.pendingEventPhotos.length; i++) {
      const photo = this.pendingEventPhotos[i];
      await new Promise<void>((resolve, reject) => {
        this.dataService
          .addGalleryItem({
            titleEn: `${titleEn} - Photo ${i + 1}`,
            titleTe: titleTe || '',
            category: 'Community Care',
            captionEn: '',
            captionTe: '',
            imageUrl: photo.url,
            imagekitFileId: photo.fileId,
            eventId
          })
          .subscribe({ next: () => resolve(), error: reject });
      });
    }
    this.pendingEventPhotos = [];
  }

  togglePublishEvent(evt: CustomEventRecord): void {
    this.loadingService.show();
    this.dataService.updateEvent(evt.id, { isPublished: !evt.isPublished }).subscribe({
      next: () => {
        this.loadingService.hide();
        evt.isPublished = !evt.isPublished;
        this.uploadMessage = evt.isPublished
          ? `"${evt.titleEn}" is now Published on the main website.`
          : `"${evt.titleEn}" moved back to Draft.`;
      },
      error: (err) => {
        this.loadingService.hide();
        this.uploadError = err?.message || 'Failed to update publish status.';
      }
    });
  }

  deleteEvent(id: string): void {
    const evt = this.customEvents.find((e) => e.id === id);
    const eventPhotos = this.getPhotosForEvent(id);
    const fileIds = [evt?.imagekitFileId, ...eventPhotos.map((p) => p.imagekitFileId)];

    this.loadingService.show();
    this.dataService.deleteEvent(id).subscribe({
      next: async () => {
        await this.imageUpload.deleteFiles(fileIds);
        this.loadingService.hide();
        if (this.selectedEventDetail?.id === id) {
          this.selectedEventDetail = null;
        }
        if (this.editingEventId === id) {
          this.editingEventId = null;
          this.resetEventForm();
        }
        this.uploadMessage = 'Event and its ImageKit photos deleted.';
      },
      error: (err) => {
        this.loadingService.hide();
        this.uploadError = err?.message || 'Failed to delete event.';
      }
    });
  }

  // --- GALLERY & NEWS ---

  async saveGalleryBatch(): Promise<void> {
    if (!this.galleryForm.titleEn.trim() || this.pendingGalleryPhotos.length === 0) {
      this.uploadError = 'Please enter a Photo Title and upload at least one image.';
      return;
    }
    this.uploadError = '';
    this.loadingService.show();
    try {
      for (let i = 0; i < this.pendingGalleryPhotos.length; i++) {
        const photo = this.pendingGalleryPhotos[i];
        const suffix = this.pendingGalleryPhotos.length > 1 ? ` (${i + 1})` : '';
        await new Promise<void>((resolve, reject) => {
          this.dataService
            .addGalleryItem({
              titleEn: `${this.galleryForm.titleEn}${suffix}`,
              titleTe: this.galleryForm.titleTe || '',
              category: this.galleryForm.category,
              captionEn: this.galleryForm.captionEn,
              captionTe: this.galleryForm.captionTe,
              imageUrl: photo.url,
              imagekitFileId: photo.fileId,
              eventId: this.galleryForm.eventId
            })
            .subscribe({ next: () => resolve(), error: reject });
        });
      }
      this.pendingGalleryPhotos = [];
      this.galleryForm.titleEn = '';
      this.galleryForm.titleTe = '';
      this.galleryForm.captionEn = '';
      this.contentTab = 'existing';
      this.existingType = 'gallery';
      this.uploadMessage = 'All uploaded photos saved to Hasura!';
    } catch (err: any) {
      this.uploadError = err?.message || 'Failed to save photos.';
    } finally {
      this.loadingService.hide();
    }
  }

  deleteGallery(id: string): void {
    const item = this.customGallery.find((g) => g.id === id);
    this.loadingService.show();
    this.dataService.deleteGalleryItem(id).subscribe({
      next: async () => {
        await this.imageUpload.deleteFiles([item?.imagekitFileId]);
        this.loadingService.hide();
        this.uploadMessage = 'Photo deleted from database and ImageKit.';
      },
      error: (err) => {
        this.loadingService.hide();
        this.uploadError = err?.message || 'Failed to delete media item.';
      }
    });
  }

  saveNewsLetter(): void {
    if (!this.newsForm.titleEn.trim() || !this.newsForm.summaryEn.trim()) {
      this.uploadError = 'Please enter Title and Summary.';
      return;
    }
    this.uploadError = '';
    this.loadingService.show();
    this.dataService.addNewsLetter({ ...this.newsForm }).subscribe({
      next: () => {
        this.loadingService.hide();
        this.newsForm = {
          docType: 'Official Letter',
          titleEn: '',
          titleTe: '',
          date: new Date().toISOString().slice(0, 10),
          source: 'LEESHA EMPOWERMENT FOUNDATION',
          summaryEn: '',
          summaryTe: '',
          attachmentUrl: '',
          imagekitFileId: ''
        };
        this.contentTab = 'existing';
        this.existingType = 'news';
        this.uploadMessage = 'News / Letter published!';
      },
      error: (err) => {
        this.loadingService.hide();
        this.uploadError = err?.message || 'Failed to save news/letter.';
      }
    });
  }

  deleteNewsLetter(id: string): void {
    const item = this.customNewsLetters.find((n) => n.id === id);
    this.loadingService.show();
    this.dataService.deleteNewsLetter(id).subscribe({
      next: async () => {
        await this.imageUpload.deleteFiles([item?.imagekitFileId]);
        this.loadingService.hide();
        this.uploadMessage = 'News / Letter and attachment deleted.';
      },
      error: (err) => {
        this.loadingService.hide();
        this.uploadError = err?.message || 'Failed to delete news/letter.';
      }
    });
  }

  private resetEventForm(): void {
    this.eventForm = {
      titleEn: '',
      titleTe: '',
      date: new Date().toISOString().slice(0, 10),
      location: '',
      statusKey: 'Upcoming',
      summaryEn: '',
      summaryTe: '',
      imageUrl: '',
      imagekitFileId: '',
      isPublished: false
    };
    this.pendingEventPhotos = [];
  }
}
