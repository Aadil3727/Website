import { PlantProduct, PlantVariantOption } from './plant.model';

/**
 * Future e-commerce extension contracts.
 * Currently inactive because Abad Nursery operates purely offline (view-only mode).
 * Keeping these interfaces isolated lets us attach a Cart Drawer or WhatsApp/Stripe/Backend
 * checkout later without rewriting PlantCard, PlantCatalog, or PlantDetailModal.
 */
export type CommerceMode = 'view-only' | 'inquiry-list' | 'cart-enabled';

export interface FutureCartItem {
  plantId: string;
  plantName: string;
  variant: PlantVariantOption;
  quantity: number;
  unitPriceInr?: number;
}

export interface FutureOrderDraft {
  items: FutureCartItem[];
  fulfillment: 'nursery-pickup' | 'local-delivery';
  customerNotes?: string;
}

export interface CommercePort {
  readonly mode: CommerceMode;
  canAddToCart(): boolean;
  onSelectPlantAction(plant: PlantProduct, variant?: PlantVariantOption): void;
}
