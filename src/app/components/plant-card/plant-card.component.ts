import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { PlantProduct } from '../../models/plant.model';
import { CommerceAdapterService } from '../../services/commerce-adapter.service';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-plant-card',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './plant-card.component.html',
  styleUrl: './plant-card.component.scss',
})
export class PlantCardComponent {
  @Input({ required: true }) plant!: PlantProduct;
  @Output() inspectPlant = new EventEmitter<PlantProduct>();

  readonly commerce = inject(CommerceAdapterService);

  onInspect(): void {
    this.inspectPlant.emit(this.plant);
  }
}
