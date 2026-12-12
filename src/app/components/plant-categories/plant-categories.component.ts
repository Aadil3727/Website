import { Component, inject } from '@angular/core';
import { CatalogService } from '../../services/catalog.service';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-plant-categories',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './plant-categories.component.html',
  styleUrl: './plant-categories.component.scss',
})
export class PlantCategoriesComponent {
  readonly catalog = inject(CatalogService);
  readonly categories = this.catalog.categories;
}
