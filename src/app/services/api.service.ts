import { Injectable, signal } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import { GalleryPhoto } from '../models/gallery.model';
import { PlantCategorySummary, PlantProduct, PlantSubcategory } from '../models/plant.model';

const TOKEN_STORAGE_KEY = 'abad_nursery_admin_token';

export interface ApiHealthStatus {
  ok: boolean;
  service: string;
  integrations: {
    googleReviewsConfigured: boolean;
    instagramConfigured: boolean;
    adminConfigured: boolean;
  };
}

export interface ApiResponse<T> {
  success: boolean;
  error?: string;
  data?: T;
}

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  readonly baseUrl = SITE_CONFIG.apiBaseUrl.replace(/\/+$/, '');
  readonly token = signal<string | null>(this.readStoredToken());
  readonly adminEmail = signal<string | null>(null);

  private readStoredToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_STORAGE_KEY);
    } catch {
      return null;
    }
  }

  private saveToken(token: string | null): void {
    this.token.set(token);
    try {
      if (token) {
        localStorage.setItem(TOKEN_STORAGE_KEY, token);
      } else {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  private authHeaders(extra: Record<string, string> = {}): Record<string, string> {
    const t = this.token();
    return t ? { ...extra, Authorization: `Bearer ${t}` } : extra;
  }

  private async requestJson<T>(
    path: string,
    options: RequestInit = {}
  ): Promise<T> {
    const response = await fetch(`${this.baseUrl}${path}`, options);
    const json = (await response.json().catch(() => ({}))) as T & { error?: string };
    if (!response.ok) {
      throw new Error(json.error || `Request failed (${response.status})`);
    }
    return json;
  }

  // ---- Health ----
  async getHealth(): Promise<ApiHealthStatus> {
    return this.requestJson<ApiHealthStatus>('/health');
  }

  // ---- Auth ----
  async login(email: string, password: string): Promise<{ token: string; email: string }> {
    const result = await this.requestJson<{
      success: boolean;
      token: string;
      admin: { email: string };
    }>('/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    this.saveToken(result.token);
    this.adminEmail.set(result.admin.email);
    return { token: result.token, email: result.admin.email };
  }

  async verifySession(): Promise<boolean> {
    if (!this.token()) {
      return false;
    }
    try {
      const result = await this.requestJson<{ success: boolean; admin: { email: string } }>(
        '/auth/me',
        { headers: this.authHeaders() }
      );
      this.adminEmail.set(result.admin.email);
      return true;
    } catch {
      this.logout();
      return false;
    }
  }

  logout(): void {
    this.saveToken(null);
    this.adminEmail.set(null);
  }

  // ---- Categories & Subcategories ----
  async getCategories(): Promise<PlantCategorySummary[]> {
    const result = await this.requestJson<{ categories: PlantCategorySummary[] }>('/categories');
    return result.categories;
  }

  async createCategory(formData: FormData): Promise<PlantCategorySummary> {
    const result = await this.requestJson<{ category: PlantCategorySummary }>('/categories', {
      method: 'POST',
      headers: this.authHeaders(),
      body: formData,
    });
    return result.category;
  }

  async updateCategory(id: string, formData: FormData): Promise<PlantCategorySummary> {
    const result = await this.requestJson<{ category: PlantCategorySummary }>(
      `/categories/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        headers: this.authHeaders(),
        body: formData,
      }
    );
    return result.category;
  }

  async deleteCategory(id: string): Promise<void> {
    await this.requestJson(`/categories/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: this.authHeaders(),
    });
  }

  async addSubcategory(categoryId: string, name: string): Promise<PlantSubcategory> {
    const result = await this.requestJson<{ subcategory: PlantSubcategory }>(
      `/categories/${encodeURIComponent(categoryId)}/subcategories`,
      {
        method: 'POST',
        headers: this.authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ name }),
      }
    );
    return result.subcategory;
  }

  async deleteSubcategory(categoryId: string, subId: string): Promise<void> {
    await this.requestJson(
      `/categories/${encodeURIComponent(categoryId)}/subcategories/${encodeURIComponent(subId)}`,
      {
        method: 'DELETE',
        headers: this.authHeaders(),
      }
    );
  }

  // ---- Plants / Products ----
  async getPlants(): Promise<PlantProduct[]> {
    const result = await this.requestJson<{ plants: PlantProduct[] }>('/plants');
    return result.plants;
  }

  async createPlant(formData: FormData): Promise<PlantProduct> {
    const result = await this.requestJson<{ plant: PlantProduct }>('/plants', {
      method: 'POST',
      headers: this.authHeaders(),
      body: formData,
    });
    return result.plant;
  }

  async updatePlant(id: string, formData: FormData): Promise<PlantProduct> {
    const result = await this.requestJson<{ plant: PlantProduct }>(
      `/plants/${encodeURIComponent(id)}`,
      {
        method: 'PUT',
        headers: this.authHeaders(),
        body: formData,
      }
    );
    return result.plant;
  }

  async deletePlant(id: string): Promise<void> {
    await this.requestJson(`/plants/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: this.authHeaders(),
    });
  }

  // ---- Gallery ----
  async getGallery(): Promise<GalleryPhoto[]> {
    const result = await this.requestJson<{ photos: GalleryPhoto[] }>('/gallery');
    return result.photos;
  }

  async uploadGalleryPhoto(formData: FormData): Promise<GalleryPhoto> {
    const result = await this.requestJson<{ photo: GalleryPhoto }>('/gallery', {
      method: 'POST',
      headers: this.authHeaders(),
      body: formData,
    });
    return result.photo;
  }

  async deleteGalleryPhoto(id: string): Promise<void> {
    await this.requestJson(`/gallery/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: this.authHeaders(),
    });
  }
}
