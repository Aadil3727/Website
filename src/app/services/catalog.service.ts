import { Injectable, computed, signal } from '@angular/core';
import { PLANTS_CATALOG } from '../data/plants.data';
import { PLANT_CATEGORIES } from '../data/categories.data';
import { PlantCategoryId, PlantProduct } from '../models/plant.model';

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  private readonly allPlants = signal<PlantProduct[]>(PLANTS_CATALOG);
  readonly categories = signal(PLANT_CATEGORIES);

  readonly activeCategory = signal<PlantCategoryId>('all');
  readonly searchQuery = signal<string>('');
  readonly selectedPlant = signal<PlantProduct | null>(null);

  readonly filteredPlants = computed<PlantProduct[]>(() => {
    const category = this.activeCategory();
    const query = this.searchQuery().trim().toLowerCase();

    return this.allPlants().filter((plant) => {
      const matchesCategory = category === 'all' || plant.category === category;
      if (!matchesCategory) {
        return false;
      }
      if (!query) {
        return true;
      }
      const haystack = [
        plant.name,
        plant.botanicalName,
        plant.categoryLabel,
        plant.shortDescription,
        ...plant.tags,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(query);
    });
  });

  setCategory(category: PlantCategoryId): void {
    this.activeCategory.set(category);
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

  selectCategoryAndScroll(category: Exclude<PlantCategoryId, 'all'>): void {
    this.setCategory(category);
    const catalogEl = document.getElementById('plants');
    catalogEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
