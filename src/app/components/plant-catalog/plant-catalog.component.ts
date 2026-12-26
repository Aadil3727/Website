import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CatalogService } from '../../services/catalog.service';
import { IconComponent } from '../../shared/icon/icon.component';
import { PlantCardComponent } from '../plant-card/plant-card.component';

@Component({
  selector: 'app-plant-catalog',
  standalone: true,
  imports: [FormsModule, IconComponent, PlantCardComponent],
  templateUrl: './plant-catalog.component.html',
  styleUrl: './plant-catalog.component.scss',
})
export class PlantCatalogComponent {
  readonly catalog = inject(CatalogService);

  resetFilters(): void {
    this.catalog.setCategory('all');
    this.catalog.setSearchQuery('');
  }
}
