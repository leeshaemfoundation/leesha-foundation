import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, catchError, map, of, tap } from 'rxjs';
import {
  FoundationEvent,
  GalleryItem,
  NewsItem,
  SITE_CONTENT
} from '../data/foundation-data';
import { HasuraGraphqlService } from './hasura-graphql.service';
import { AppLanguage } from './language.service';

export interface CustomEventRecord {
  id: string;
  titleEn: string;
  titleTe: string;
  date: string;
  location: string;
  summaryEn: string;
  summaryTe: string;
  statusKey: 'Recent' | 'Upcoming';
  imageUrl?: string;
  imagekitFileId?: string;
  isPublished: boolean;
  createdAt: string;
}

export interface CustomGalleryRecord {
  id: string;
  titleEn: string;
  titleTe: string;
  category: string;
  captionEn: string;
  captionTe: string;
  imageUrl: string;
  imagekitFileId?: string;
  eventId?: string;
  createdAt: string;
}

export interface CustomNewsLetterRecord {
  id: string;
  docType: 'News' | 'Official Letter' | 'Press Release';
  titleEn: string;
  titleTe: string;
  date: string;
  source: string;
  summaryEn: string;
  summaryTe: string;
  attachmentUrl?: string;
  imagekitFileId?: string;
  createdAt: string;
}

export interface WebsiteSettings {
  email: string;
  phone: string;
  address: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  stat3Value: string;
  stat3Label: string;
  stat4Value: string;
  stat4Label: string;
}

@Injectable({
  providedIn: 'root'
})
export class FoundationDataService {
  private readonly settingsKey = 'lef_website_settings';
  private readonly events$ = new BehaviorSubject<CustomEventRecord[]>([]);
  private readonly gallery$ = new BehaviorSubject<CustomGalleryRecord[]>([]);
  private readonly news$ = new BehaviorSubject<CustomNewsLetterRecord[]>([]);
  private readonly settings$ = new BehaviorSubject<WebsiteSettings>(this.readSettings());

  constructor(private hasura: HasuraGraphqlService) {
    this.refreshAll();
  }

  refreshAll(): void {
    this.loadEvents().subscribe();
    this.loadGallery().subscribe();
    this.loadNewsAndLetters().subscribe();
  }

  getWebsiteSettings(): WebsiteSettings {
    return this.settings$.value;
  }

  saveWebsiteSettings(settings: WebsiteSettings): void {
    this.settings$.next(settings);
    try {
      localStorage.setItem(this.settingsKey, JSON.stringify(settings));
    } catch {
      // Ignore storage errors
    }
  }

  private readSettings(): WebsiteSettings {
    const en = SITE_CONTENT.en;
    const defaults: WebsiteSettings = {
      email: en.brand.email,
      phone: en.brand.phone,
      address: en.brand.address,
      stat1Value: en.stats[0].value,
      stat1Label: en.stats[0].label,
      stat2Value: en.stats[1].value,
      stat2Label: en.stats[1].label,
      stat3Value: en.stats[2].value,
      stat3Label: en.stats[2].label,
      stat4Value: en.stats[3].value,
      stat4Label: en.stats[3].label
    };
    try {
      const raw = localStorage.getItem(this.settingsKey);
      return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
    } catch {
      return defaults;
    }
  }

  loadEvents(): Observable<CustomEventRecord[]> {
    const query = `
      query GetEvents {
        events(order_by: { created_at: desc }) {
          id
          title_en
          title_te
          event_date
          location
          status
          summary_en
          summary_te
          image_url
          imagekit_file_id
          is_published
          created_at
        }
      }
    `;

    return this.hasura.execute<{ events: any[] }>(query).pipe(
      map((res) =>
        (res.events || []).map((row) => ({
          id: row.id,
          titleEn: row.title_en,
          titleTe: row.title_te || '',
          date: row.event_date,
          location: row.location,
          summaryEn: row.summary_en,
          summaryTe: row.summary_te || '',
          statusKey: (row.status === 'Recent' ? 'Recent' : 'Upcoming') as 'Recent' | 'Upcoming',
          imageUrl: row.image_url || '',
          imagekitFileId: row.imagekit_file_id || '',
          isPublished: row.is_published !== false,
          createdAt: row.created_at
        }))
      ),
      tap((list) => this.events$.next(list)),
      catchError(() => of(this.events$.value))
    );
  }

  loadGallery(): Observable<CustomGalleryRecord[]> {
    const query = `
      query GetGallery {
        gallery_media(where: { is_published: { _eq: true } }, order_by: { created_at: desc }) {
          id
          title_en
          title_te
          category
          caption_en
          caption_te
          image_url
          imagekit_file_id
          event_id
          created_at
        }
      }
    `;

    return this.hasura.execute<{ gallery_media: any[] }>(query).pipe(
      map((res) =>
        (res.gallery_media || []).map((row) => ({
          id: row.id,
          titleEn: row.title_en,
          titleTe: row.title_te || '',
          category: row.category,
          captionEn: row.caption_en || '',
          captionTe: row.caption_te || '',
          imageUrl: row.image_url,
          imagekitFileId: row.imagekit_file_id || '',
          eventId: row.event_id || '',
          createdAt: row.created_at
        }))
      ),
      tap((list) => this.gallery$.next(list)),
      catchError(() => of(this.gallery$.value))
    );
  }

  loadNewsAndLetters(): Observable<CustomNewsLetterRecord[]> {
    const query = `
      query GetNewsAndLetters {
        news_and_letters(where: { is_published: { _eq: true } }, order_by: { published_date: desc }) {
          id
          doc_type
          title_en
          title_te
          published_date
          source_name
          summary_en
          summary_te
          attachment_url
          imagekit_file_id
          created_at
        }
      }
    `;

    return this.hasura.execute<{ news_and_letters: any[] }>(query).pipe(
      map((res) =>
        (res.news_and_letters || []).map((row) => ({
          id: row.id,
          docType: row.doc_type,
          titleEn: row.title_en,
          titleTe: row.title_te || '',
          date: row.published_date,
          source: row.source_name,
          summaryEn: row.summary_en,
          summaryTe: row.summary_te || '',
          attachmentUrl: row.attachment_url || '',
          imagekitFileId: row.imagekit_file_id || '',
          createdAt: row.created_at
        }))
      ),
      tap((list) => this.news$.next(list)),
      catchError(() => of(this.news$.value))
    );
  }

  /** Public pages only see published events */
  getEvents(lang: AppLanguage): Array<FoundationEvent & { imageUrl?: string }> {
    const published = this.events$.value
      .filter((item) => item.isPublished)
      .map((item) => ({
        id: item.id,
        title: lang === 'te' && item.titleTe ? item.titleTe : item.titleEn,
        date: item.date,
        location: item.location,
        summary: lang === 'te' && item.summaryTe ? item.summaryTe : item.summaryEn,
        statusKey: item.statusKey,
        statusLabel:
          item.statusKey === 'Upcoming'
            ? lang === 'te'
              ? 'రాబోయేది'
              : 'Upcoming'
            : lang === 'te'
            ? 'ఇటీవలి'
            : 'Recent',
        imageUrl: item.imageUrl
      }));

    return [...published, ...SITE_CONTENT[lang].events];
  }

  getEventById(
    id: string,
    lang: AppLanguage
  ): (FoundationEvent & { imageUrl?: string }) | undefined {
    return this.getEvents(lang).find((evt) => evt.id === id);
  }

  getPhotosForEvent(
    eventId: string,
    lang: AppLanguage
  ): Array<GalleryItem & { imageUrl?: string }> {
    return this.gallery$.value
      .filter((item) => item.eventId === eventId)
      .map((item) => ({
        id: item.id,
        title: lang === 'te' && item.titleTe ? item.titleTe : item.titleEn,
        category: item.category,
        caption: lang === 'te' && item.captionTe ? item.captionTe : item.captionEn,
        imageUrl: item.imageUrl
      }));
  }

  getGallery(lang: AppLanguage): Array<GalleryItem & { imageUrl?: string }> {
    const custom = this.gallery$.value.map((item) => ({
      id: item.id,
      title: lang === 'te' && item.titleTe ? item.titleTe : item.titleEn,
      category: item.category,
      caption: lang === 'te' && item.captionTe ? item.captionTe : item.captionEn,
      imageUrl: item.imageUrl
    }));

    return [...custom, ...SITE_CONTENT[lang].gallery];
  }

  getNewsAndLetters(
    lang: AppLanguage
  ): Array<NewsItem & { docType?: string; attachmentUrl?: string }> {
    const custom = this.news$.value.map((item) => ({
      id: item.id,
      title: lang === 'te' && item.titleTe ? item.titleTe : item.titleEn,
      date: item.date,
      source: `${item.docType} • ${item.source}`,
      summary: lang === 'te' && item.summaryTe ? item.summaryTe : item.summaryEn,
      docType: item.docType,
      attachmentUrl: item.attachmentUrl
    }));

    return [...custom, ...SITE_CONTENT[lang].news];
  }

  getCustomEvents(): CustomEventRecord[] {
    return this.events$.value;
  }

  getCustomGallery(): CustomGalleryRecord[] {
    return this.gallery$.value;
  }

  getCustomNewsLetters(): CustomNewsLetterRecord[] {
    return this.news$.value;
  }

  addEvent(record: Omit<CustomEventRecord, 'id' | 'createdAt'>): Observable<string> {
    const mutation = `
      mutation InsertEvent($object: events_insert_input!) {
        insert_events_one(object: $object) {
          id
        }
      }
    `;
    return this.hasura
      .execute<{ insert_events_one: { id: string } }>(mutation, {
        object: {
          title_en: record.titleEn,
          title_te: record.titleTe || null,
          event_date: record.date,
          location: record.location,
          status: record.statusKey,
          summary_en: record.summaryEn,
          summary_te: record.summaryTe || null,
          image_url: record.imageUrl || null,
          imagekit_file_id: record.imagekitFileId || null,
          is_published: record.isPublished
        }
      })
      .pipe(
        tap(() => this.loadEvents().subscribe()),
        map((res) => res.insert_events_one.id)
      );
  }

  updateEvent(
    id: string,
    record: Partial<Omit<CustomEventRecord, 'id' | 'createdAt'>>
  ): Observable<void> {
    const mutation = `
      mutation UpdateEvent($id: uuid!, $set: events_set_input!) {
        update_events_by_pk(pk_columns: { id: $id }, _set: $set) {
          id
        }
      }
    `;
    const setPayload: Record<string, any> = {};
    if (record.titleEn !== undefined) setPayload['title_en'] = record.titleEn;
    if (record.titleTe !== undefined) setPayload['title_te'] = record.titleTe || null;
    if (record.date !== undefined) setPayload['event_date'] = record.date;
    if (record.location !== undefined) setPayload['location'] = record.location;
    if (record.statusKey !== undefined) setPayload['status'] = record.statusKey;
    if (record.summaryEn !== undefined) setPayload['summary_en'] = record.summaryEn;
    if (record.summaryTe !== undefined) setPayload['summary_te'] = record.summaryTe || null;
    if (record.imageUrl !== undefined) setPayload['image_url'] = record.imageUrl || null;
    if (record.imagekitFileId !== undefined)
      setPayload['imagekit_file_id'] = record.imagekitFileId || null;
    if (record.isPublished !== undefined) setPayload['is_published'] = record.isPublished;

    return this.hasura.execute(mutation, { id, set: setPayload }).pipe(
      tap(() => this.loadEvents().subscribe()),
      map(() => void 0)
    );
  }

  deleteEvent(id: string): Observable<void> {
    const mutation = `
      mutation DeleteEvent($id: uuid!) {
        delete_events_by_pk(id: $id) {
          id
        }
      }
    `;
    return this.hasura.execute(mutation, { id }).pipe(
      tap(() => this.loadEvents().subscribe()),
      map(() => void 0)
    );
  }

  addGalleryItem(record: Omit<CustomGalleryRecord, 'id' | 'createdAt'>): Observable<void> {
    const mutation = `
      mutation InsertGallery($object: gallery_media_insert_input!) {
        insert_gallery_media_one(object: $object) {
          id
        }
      }
    `;
    return this.hasura
      .execute(mutation, {
        object: {
          title_en: record.titleEn,
          title_te: record.titleTe || null,
          category: record.category,
          caption_en: record.captionEn || null,
          caption_te: record.captionTe || null,
          image_url: record.imageUrl,
          imagekit_file_id: record.imagekitFileId || 'manual-url',
          event_id: record.eventId || null
        }
      })
      .pipe(
        tap(() => this.loadGallery().subscribe()),
        map(() => void 0)
      );
  }

  deleteGalleryItem(id: string): Observable<void> {
    const mutation = `
      mutation DeleteGallery($id: uuid!) {
        delete_gallery_media_by_pk(id: $id) {
          id
        }
      }
    `;
    return this.hasura.execute(mutation, { id }).pipe(
      tap(() => this.loadGallery().subscribe()),
      map(() => void 0)
    );
  }

  addNewsLetter(record: Omit<CustomNewsLetterRecord, 'id' | 'createdAt'>): Observable<void> {
    const mutation = `
      mutation InsertNewsLetter($object: news_and_letters_insert_input!) {
        insert_news_and_letters_one(object: $object) {
          id
        }
      }
    `;
    return this.hasura
      .execute(mutation, {
        object: {
          doc_type: record.docType,
          title_en: record.titleEn,
          title_te: record.titleTe || null,
          published_date: record.date,
          source_name: record.source,
          summary_en: record.summaryEn,
          summary_te: record.summaryTe || null,
          attachment_url: record.attachmentUrl || null,
          imagekit_file_id: record.imagekitFileId || null
        }
      })
      .pipe(
        tap(() => this.loadNewsAndLetters().subscribe()),
        map(() => void 0)
      );
  }

  deleteNewsLetter(id: string): Observable<void> {
    const mutation = `
      mutation DeleteNewsLetter($id: uuid!) {
        delete_news_and_letters_by_pk(id: $id) {
          id
        }
      }
    `;
    return this.hasura.execute(mutation, { id }).pipe(
      tap(() => this.loadNewsAndLetters().subscribe()),
      map(() => void 0)
    );
  }

  submitContactInquiry(input: {
    fullName: string;
    email: string;
    subject: string;
    message: string;
  }): Observable<void> {
    const mutation = `
      mutation InsertContactInquiry($object: contact_inquiries_insert_input!) {
        insert_contact_inquiries_one(object: $object) {
          id
        }
      }
    `;
    return this.hasura
      .execute(mutation, {
        object: {
          full_name: input.fullName,
          email: input.email,
          subject: input.subject,
          message: input.message
        }
      })
      .pipe(map(() => void 0));
  }
}
