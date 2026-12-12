import { Injectable, computed, signal } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import {
  CommerceMode,
  CommercePort,
  FutureCartItem,
} from '../models/commerce-ready.model';
import { PlantProduct, PlantVariantOption } from '../models/plant.model';

/**
 * Architectural bridge between today's offline view-only experience
 * and future e-commerce (cart / online ordering).
 *
 * Right now `mode` is 'view-only' so no cart UI or checkout actions are active.
 * In the future, switching SITE_CONFIG.features.enableCart = true unlocks
 * item state here without rewriting the catalog or component templates.
 */
@Injectable({
  providedIn: 'root',
})
export class CommerceAdapterService implements CommercePort {
  readonly mode: CommerceMode = SITE_CONFIG.features.commerceMode;
  readonly showPrices = SITE_CONFIG.features.showPrices;
  readonly isCartEnabled = signal<boolean>(SITE_CONFIG.features.enableCart);

  private readonly draftItems = signal<FutureCartItem[]>([]);
  readonly totalItemsCount = computed(() =>
    this.draftItems().reduce((sum, item) => sum + item.quantity, 0)
  );

  canAddToCart(): boolean {
    return this.isCartEnabled() && this.mode === 'cart-enabled';
  }

  onSelectPlantAction(plant: PlantProduct, variant?: PlantVariantOption): void {
    if (!this.canAddToCart()) {
      // Offline mode: visitors inspect the plant details and visit Abad Nursery in person.
      return;
    }

    const chosenVariant = variant ?? plant.variants[0];
    if (!chosenVariant) {
      return;
    }

    this.draftItems.update((items) => {
      const existing = items.find(
        (i) => i.plantId === plant.id && i.variant.potSize === chosenVariant.potSize
      );
      if (existing) {
        return items.map((i) =>
          i.plantId === plant.id && i.variant.potSize === chosenVariant.potSize
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [
        ...items,
        {
          plantId: plant.id,
          plantName: plant.name,
          variant: chosenVariant,
          quantity: 1,
          unitPriceInr: chosenVariant.priceInr,
        },
      ];
    });
  }
}
