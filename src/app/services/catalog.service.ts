import { Injectable, computed, inject, signal } from '@angular/core';
import { PLANT_CATEGORIES } from '../data/categories.data';
import { GALLERY_PHOTOS } from '../data/gallery-manifest.generated';
import { PLANTS_CATALOG } from '../data/plants.data';
import { GalleryPhoto } from '../models/gallery.model';
import {
  PlantCategoryId,
  PlantCategorySummary,
  PlantProduct,
  PlantSubcategory,
} from '../models/plant.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  private readonly api = inject(ApiService);

  readonly allPlants = signal<PlantProduct[]>(PLANTS_CATALOG);
  readonly categories = signal<PlantCategorySummary[]>(PLANT_CATEGORIES);
  readonly galleryPhotos = signal<GalleryPhoto[]>(GALLERY_PHOTOS);
  readonly isUsingLiveApi = signal<boolean>(false);

  readonly activeCategory = signal<PlantCategoryId>('all');
  readonly activeSubcategory = signal<string>('all');
  readonly searchQuery = signal<string>('');
  readonly selectedPlant = signal<PlantProduct | null>(null);

  readonly activeSubcategories = computed<PlantSubcategory[]>(() => {
    const categoryId = this.activeCategory();
    if (categoryId === 'all') {
      return [];
    }
    const found = this.categories().find((c) => c.id === categoryId);
    return found?.subcategories ?? [];
  });

  readonly filteredPlants = computed<PlantProduct[]>(() => {
    const category = this.activeCategory();
    const subcategory = this.activeSubcategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.allPlants().filter((plant) => {
      const matchesCategory = category === 'all' || plant.category === category;
      if (!matchesCategory) {
        return false;
      }
      const matchesSub = subcategory === 'all' || plant.subcategory === subcategory;
      if (!matchesSub) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [
        plant.name,
        plant.botanicalName,
        plant.categoryLabel,
        plant.subcategoryLabel || '',
        plant.shortDescription,
        ...plant.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  });

  async refreshFromApi(): Promise<boolean> {
    try {
      const [categories, plants, gallery] = await Promise.all([
        this.api.getCategories(),
        this.api.getPlants(),
        this.api.getGallery(),
      ]);
      this.categories.set(categories);
      this.allPlants.set(plants);
      this.galleryPhotos.set(gallery);
      this.isUsingLiveApi.set(true);
      return true;
    } catch {
      // Keep bundled fallback showcase data if backend API is not running
      this.isUsingLiveApi.set(false);
      return false;
    }
  }

  setCategory(category: PlantCategoryId): void {
    this.activeCategory.set(category);
    this.activeSubcategory.set('all');
  }

  setSubcategory(subcategory: string): void {
    this.activeSubcategory.set(subcategory);
  }

  setSearchQuery(query: string): void {
    this.searchQuery.set(query);
  }

  openPlantDetails(plant: PlantProduct): void {
    this.selectedPlant.set(plant);
  }

  closePlantDetails(): void {
    this.selectedPlant.set(null);
  }

  selectCategoryAndScroll(category: string): void {
    this.setCategory(category);
    const catalogEl = document.getElementById('plants');
    catalogEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
