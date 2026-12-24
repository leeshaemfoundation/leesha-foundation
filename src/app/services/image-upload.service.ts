import { Injectable } from '@angular/core';
import { CONSTANTS } from '../environments/constants';

export interface ImageKitUploadResult {
  url: string;
  fileId: string;
  name: string;
  filePath: string;
}

@Injectable({
  providedIn: 'root'
})
export class ImageUploadService {
  /**
   * Compresses an image file in the browser using Canvas without noticeable quality loss.
   * Reduces large camera/phone photos (e.g. 5MB) down to ~150-350KB.
   */
  async compressImage(file: File, maxWidth = 1600, quality = 0.85): Promise<File> {
    if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') {
      return file;
    }

    return new Promise<File>((resolve) => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);

      img.onload = () => {
        URL.revokeObjectURL(objectUrl);

        let { width, height } = img;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(file);
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const outputType = file.type === 'image/png' ? 'image/jpeg' : file.type;
        canvas.toBlob(
          (blob) => {
            if (!blob || blob.size >= file.size) {
              resolve(file);
              return;
            }
            const compressedName = file.name.replace(/\.[^.]+$/, '.jpg');
            resolve(new File([blob], compressedName, { type: outputType }));
          },
          outputType,
          quality
        );
      };

      img.onerror = () => {
        URL.revokeObjectURL(objectUrl);
        resolve(file);
      };

      img.src = objectUrl;
    });
  }

  /**
   * Compresses and uploads a single file directly to ImageKit.
   */
  async uploadFile(file: File, folder: string): Promise<ImageKitUploadResult> {
    const compressed = await this.compressImage(file);
    const auth = await this.getAuthParams();

    const formData = new FormData();
    formData.append('file', compressed);
    formData.append('fileName', compressed.name);
    formData.append('publicKey', CONSTANTS.imagekit.publicKey);
    formData.append('signature', auth.signature);
    formData.append('expire', String(auth.expire));
    formData.append('token', auth.token);
    formData.append('folder', folder);
    formData.append('useUniqueFileName', 'true');

    const response = await fetch('https://upload.imagekit.io/api/v1/files/upload', {
      method: 'POST',
      body: formData
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`ImageKit upload failed (${response.status}): ${errText}`);
    }

    const data = await response.json();
    return {
      url: data.url,
      fileId: data.fileId,
      name: data.name,
      filePath: data.filePath
    };
  }

  /**
   * Deletes a single file from ImageKit by fileId (best-effort; ignores manual URLs or missing files).
   */
  async deleteFile(fileId?: string): Promise<void> {
    if (!fileId || fileId === 'manual-url' || !CONSTANTS.imagekit.privateKey) {
      return;
    }

    try {
      const authHeader = `Basic ${btoa(`${CONSTANTS.imagekit.privateKey}:`)}`;
      const response = await fetch(
        `https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: authHeader
          }
        }
      );

      if (!response.ok && response.status !== 404) {
        console.warn(`ImageKit delete returned ${response.status} for fileId=${fileId}`);
      }
    } catch (err) {
      console.warn(`ImageKit delete failed for fileId=${fileId}`, err);
    }
  }

  /**
   * Deletes multiple files from ImageKit by their fileIds.
   */
  async deleteFiles(fileIds: Array<string | undefined>): Promise<void> {
    const uniqueIds = Array.from(
      new Set(fileIds.filter((id): id is string => Boolean(id && id !== 'manual-url')))
    );
    await Promise.all(uniqueIds.map((id) => this.deleteFile(id)));
  }

  /**
   * Compresses and uploads multiple files in sequence with progress callback.
   */
  async uploadMultiple(
    files: FileList | File[],
    folder: string,
    onProgress?: (completed: number, total: number) => void
  ): Promise<ImageKitUploadResult[]> {
    const list = Array.from(files);
    const results: ImageKitUploadResult[] = [];
    if (onProgress) {
      onProgress(0, list.length);
    }
    for (let i = 0; i < list.length; i++) {
      const uploaded = await this.uploadFile(list[i], folder);
      results.push(uploaded);
      if (onProgress) {
        onProgress(i + 1, list.length);
      }
    }
    return results;
  }

  /**
   * Builds an organized, chronologically sortable ImageKit folder path:
   * e.g. /leesha-foundation/events/2026-12-24_health-eye-camp/
   */
  buildFolderPath(baseFolder: string, name?: string, date?: string): string {
    const cleanBase = baseFolder.replace(/\/+$/, '');
    const safeDate = (date || new Date().toISOString().slice(0, 10)).replace(/[^0-9-]/g, '');
    const slug = (name || 'untitled')
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 50) || 'untitled';
    return `${cleanBase}/${safeDate}_${slug}/`;
  }

  /**
   * Appends ImageKit auto-format & width optimization for lazy-loaded views.
   */
  optimizeUrl(url: string | undefined, width = 800): string {
    if (!url) return '';
    if (url.includes('ik.imagekit.io') && !url.includes('tr=')) {
      const sep = url.includes('?') ? '&' : '?';
      return `${url}${sep}tr=w-${width},q-80,f-auto`;
    }
    return url;
  }

  private async getAuthParams(): Promise<{ token: string; expire: number; signature: string }> {
    try {
      const res = await fetch(CONSTANTS.imagekit.authenticationEndpoint);
      if (res.ok) {
        return await res.json();
      }
    } catch {
      // Fallback to local Web Crypto HMAC-SHA1 signing if local auth server is not running
    }

    const token =
      typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
    const expire = Math.floor(Date.now() / 1000) + 2400;
    const signature = await this.hmacSha1Hex(CONSTANTS.imagekit.privateKey, `${token}${expire}`);
    return { token, expire, signature };
  }

  private async hmacSha1Hex(secret: string, message: string): Promise<string> {
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      enc.encode(secret),
      { name: 'HMAC', hash: 'SHA-1' },
      false,
      ['sign']
    );
    const sig = await crypto.subtle.sign('HMAC', key, enc.encode(message));
    return Array.from(new Uint8Array(sig))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
}
