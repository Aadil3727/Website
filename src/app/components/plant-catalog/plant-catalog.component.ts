import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlantCategoryId } from '../../models/plant.model';
import { CatalogService } from '../../services/catalog.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { PlantCardComponent } from '../plant-card/plant-card.component';

interface CategoryFilterTab {
  id: PlantCategoryId;
  label: string;
}

@Component({
  selector: 'app-plant-catalog',
  standalone: true,
  imports: [FormsModule, IconComponent, PlantCardComponent],
  templateUrl: './plant-catalog.component.html',
  styleUrl: './plant-catalog.component.scss',
})
export class PlantCatalogComponent {
  readonly catalog = inject(CatalogService);

  readonly tabs: CategoryFilterTab[] = [
    { id: 'all', label: 'All Plants' },
    { id: 'roses-flowers', label: 'Roses & Flowers' },
    { id: 'indoor-greens', label: 'Indoor Greens' },
    { id: 'fruit-saplings', label: 'Fruit Saplings' },
    { id: 'succulents-bonsai', label: 'Succulents & Bonsai' },
    { id: 'soil-care', label: 'Soil & Care' },
  ];

  resetFilters(): void {
    this.catalog.setCategory('all');
    this.catalog.setSearchQuery('');
  }
}
