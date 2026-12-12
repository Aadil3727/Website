import { Component, HostListener, inject } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { CatalogService } from '../../services/catalog.service';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-plant-detail-modal',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './plant-detail-modal.component.html',
  styleUrl: './plant-detail-modal.component.scss',
})
export class PlantDetailModalComponent {
  readonly catalog = inject(CatalogService);
  readonly config = SITE_CONFIG;

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.catalog.selectedPlant()) {
      this.catalog.closePlantDetails();
    }
  }

  visitNursery(): void {
    this.catalog.closePlantDetails();
    document.getElementById('visit')?.scrollIntoView({ behavior: 'smooth' });
  }
}
