import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../config/site.config';
import { GalleryPhoto } from '../../models/gallery.model';
import {
  PlantCategorySummary,
  PlantProduct,
  PlantSubcategory,
  PlantVariantOption,
} from '../../models/plant.model';
import { ApiHealthStatus, ApiService } from '../../services/api.service';
import { IconComponent } from '../../shared/icon/icon.component';

type AdminTab = 'plants' | 'categories' | 'gallery' | 'integrations';

@Component({
  selector: 'app-admin-page',
  standalone: true,
  imports: [FormsModule, RouterLink, IconComponent],
  templateUrl: './admin-page.component.html',
  styleUrl: './admin-page.component.scss',
})
export class AdminPageComponent implements OnInit {
  private readonly api = inject(ApiService);
  readonly config = SITE_CONFIG;

  // Auth state
  readonly checkingAuth = signal(true);
  readonly isAuthenticated = signal(false);
  readonly loginEmail = signal('');
  readonly loginPassword = signal('');
  readonly authError = signal('');
  readonly authBusy = signal(false);

  // Dashboard state
  readonly activeTab = signal<AdminTab>('plants');
  readonly loadingData = signal(false);
  readonly toastMessage = signal<{ text: string; tone: 'success' | 'error' } | null>(null);
  readonly health = signal<ApiHealthStatus | null>(null);
  readonly categories = signal<PlantCategorySummary[]>([]);
  readonly plants = signal<PlantProduct[]>([]);
  readonly galleryPhotos = signal<GalleryPhoto[]>([]);
  readonly googlePreviewStatus = signal<string>('');

  // Computed metrics
  readonly totalSubcategories = computed(() =>
    this.categories().reduce((sum, c) => sum + (c.subcategories?.length ?? 0), 0)
  );

  // Plant form state
  readonly editingPlantId = signal<string | null>(null);
  plantName = '';
  plantBotanical = '';
  plantCategory = '';
  plantSubcategory = '';
  plantAvailability = 'In Nursery Stock';
  plantShortDesc = '';
  plantNurseryNote = '';
  plantSunlight = 'Bright Indirect';
  plantWatering = 'Moderate (2–3x/wk)';
  plantSoilTip = '';
  plantBestPlacement = '';
  plantTags = '';
  plantFeatured = false;
  plantVariants: PlantVariantOption[] = [{ label: 'Nursery Pot', potSize: '6 inch' }];
  plantImageFile: File | null = null;
  plantImagePreview = '';
  plantSearch = '';

  readonly filteredAdminPlants = computed(() => {
    const q = this.plantSearch.trim().toLowerCase();
    if (!q) return this.plants();
    return this.plants().filter((p) =>
      [p.name, p.botanicalName, p.categoryLabel, p.subcategoryLabel || '']
        .join(' ')
        .toLowerCase()
        .includes(q)
    );
  });

  readonly formSubcategories = computed<PlantSubcategory[]>(() => {
    const found = this.categories().find((c) => c.id === this.plantCategory);
    return found?.subcategories ?? [];
  });

  // Category form state
  readonly editingCategoryId = signal<string | null>(null);
  catTitle = '';
  catSubtitle = '';
  catAccent: PlantCategorySummary['accentColor'] = 'emerald';
  catImageFile: File | null = null;
  catImagePreview = '';
  newSubInputs: Record<string, string> = {};

  // Gallery form state
  galleryTitle = '';
  galleryCategory = 'Nursery Moments';
  galleryCaption = '';
  galleryImageFile: File | null = null;
  galleryImagePreview = '';

  async ngOnInit(): Promise<void> {
    const valid = await this.api.verifySession();
    this.isAuthenticated.set(valid);
    this.checkingAuth.set(false);
    if (valid) {
      await this.loadAllData();
    } else {
      await this.checkHealthSilent();
    }
  }

  private showToast(text: string, tone: 'success' | 'error' = 'success'): void {
    this.toastMessage.set({ text, tone });
    setTimeout(() => {
      if (this.toastMessage()?.text === text) {
        this.toastMessage.set(null);
      }
    }, 4000);
  }

  private async checkHealthSilent(): Promise<void> {
    try {
      this.health.set(await this.api.getHealth());
    } catch {
      this.health.set(null);
    }
  }

  async onLogin(): Promise<void> {
    this.authError.set('');
    this.authBusy.set(true);
    try {
      await this.api.login(this.loginEmail(), this.loginPassword());
      this.isAuthenticated.set(true);
      this.loginPassword.set('');
      await this.loadAllData();
    } catch (err) {
      this.authError.set(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      this.authBusy.set(false);
    }
  }

  logout(): void {
    this.api.logout();
    this.isAuthenticated.set(false);
  }

  async loadAllData(): Promise<void> {
    this.loadingData.set(true);
    try {
      const [health, categories, plants, gallery] = await Promise.all([
        this.api.getHealth(),
        this.api.getCategories(),
        this.api.getPlants(),
        this.api.getGallery(),
      ]);
      this.health.set(health);
      this.categories.set(categories);
      this.plants.set(plants);
      this.galleryPhotos.set(gallery);
      if (!this.plantCategory && categories.length > 0) {
        this.plantCategory = categories[0].id;
      }
    } catch (err) {
      this.showToast(
        err instanceof Error ? err.message : 'Could not reach backend API server.',
        'error'
      );
    } finally {
      this.loadingData.set(false);
    }
  }

  // ---- Plant Form Handlers ----
  onPlantCategoryChange(): void {
    const subs = this.formSubcategories();
    if (!subs.some((s) => s.id === this.plantSubcategory)) {
      this.plantSubcategory = '';
    }
  }

  onPlantFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.plantImageFile = file;
    if (file) {
      const reader = new FileReader();
      reader.onload = () => (this.plantImagePreview = String(reader.result || ''));
      reader.readAsDataURL(file);
    }
  }

  addVariantRow(): void {
    this.plantVariants = [...this.plantVariants, { label: '', potSize: '' }];
  }

  removeVariantRow(index: number): void {
    this.plantVariants = this.plantVariants.filter((_, i) => i !== index);
  }

  editPlant(plant: PlantProduct): void {
    this.editingPlantId.set(plant.id);
    this.plantName = plant.name;
    this.plantBotanical = plant.botanicalName;
    this.plantCategory = plant.category;
    this.plantSubcategory = plant.subcategory || '';
    this.plantAvailability = plant.availability;
    this.plantShortDesc = plant.shortDescription;
    this.plantNurseryNote = plant.nurseryNote;
    this.plantSunlight = plant.care.sunlight;
    this.plantWatering = plant.care.watering;
    this.plantSoilTip = plant.care.soilTip;
    this.plantBestPlacement = plant.care.bestPlacement;
    this.plantTags = (plant.tags || []).join(', ');
    this.plantFeatured = Boolean(plant.featured);
    this.plantVariants =
      plant.variants && plant.variants.length > 0
        ? plant.variants.map((v) => ({ ...v }))
        : [{ label: 'Nursery Pot', potSize: '6 inch' }];
    this.plantImageFile = null;
    this.plantImagePreview = plant.image;
    this.activeTab.set('plants');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  resetPlantForm(): void {
    this.editingPlantId.set(null);
    this.plantName = '';
    this.plantBotanical = '';
    this.plantCategory = this.categories()[0]?.id || '';
    this.plantSubcategory = '';
    this.plantAvailability = 'In Nursery Stock';
    this.plantShortDesc = '';
    this.plantNurseryNote = '';
    this.plantSunlight = 'Bright Indirect';
    this.plantWatering = 'Moderate (2–3x/wk)';
    this.plantSoilTip = '';
    this.plantBestPlacement = '';
    this.plantTags = '';
    this.plantFeatured = false;
    this.plantVariants = [{ label: 'Nursery Pot', potSize: '6 inch' }];
    this.plantImageFile = null;
    this.plantImagePreview = '';
  }

  async savePlant(): Promise<void> {
    if (!this.plantName.trim() || !this.plantCategory) {
      this.showToast('Plant name and category are required.', 'error');
      return;
    }
    if (!this.editingPlantId() && !this.plantImageFile && !this.plantImagePreview) {
      this.showToast('Please select a plant image to upload.', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('name', this.plantName.trim());
    formData.append('botanicalName', this.plantBotanical.trim());
    formData.append('category', this.plantCategory);
    formData.append('subcategory', this.plantSubcategory);
    formData.append('availability', this.plantAvailability);
    formData.append('shortDescription', this.plantShortDesc.trim());
    formData.append('nurseryNote', this.plantNurseryNote.trim());
    formData.append('sunlight', this.plantSunlight);
    formData.append('watering', this.plantWatering);
    formData.append('soilTip', this.plantSoilTip.trim());
    formData.append('bestPlacement', this.plantBestPlacement.trim());
    formData.append('tags', this.plantTags);
    formData.append('featured', String(this.plantFeatured));

    const cleanVariants = this.plantVariants.filter((v) => v.label.trim() || v.potSize.trim());
    formData.append(
      'variants',
      JSON.stringify(
        cleanVariants.length > 0 ? cleanVariants : [{ label: 'Nursery Pot', potSize: '6 inch' }]
      )
    );

    if (this.plantImageFile) {
      formData.append('image', this.plantImageFile);
    }

    try {
      if (this.editingPlantId()) {
        await this.api.updatePlant(this.editingPlantId()!, formData);
        this.showToast('Plant updated successfully.');
      } else {
        await this.api.createPlant(formData);
        this.showToast('New plant uploaded to live catalog.');
      }
      this.resetPlantForm();
      await this.loadAllData();
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Failed to save plant.', 'error');
    }
  }

  async deletePlant(plant: PlantProduct): Promise<void> {
    if (!confirm(`Delete "${plant.name}" from the nursery catalog?`)) {
      return;
    }
    try {
      await this.api.deletePlant(plant.id);
      this.showToast(`Removed "${plant.name}".`);
      if (this.editingPlantId() === plant.id) {
        this.resetPlantForm();
      }
      await this.loadAllData();
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Failed to delete plant.', 'error');
    }
  }

  // ---- Category & Subcategory Handlers ----
  onCategoryFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.catImageFile = file;
    if (file) {
      const reader = new FileReader();
      reader.onload = () => (this.catImagePreview = String(reader.result || ''));
      reader.readAsDataURL(file);
    }
  }

  editCategory(cat: PlantCategorySummary): void {
    this.editingCategoryId.set(cat.id);
    this.catTitle = cat.title;
    this.catSubtitle = cat.subtitle;
    this.catAccent = cat.accentColor;
    this.catImageFile = null;
    this.catImagePreview = cat.image;
  }

  resetCategoryForm(): void {
    this.editingCategoryId.set(null);
    this.catTitle = '';
    this.catSubtitle = '';
    this.catAccent = 'emerald';
    this.catImageFile = null;
    this.catImagePreview = '';
  }

  async saveCategory(): Promise<void> {
    if (!this.catTitle.trim()) {
      this.showToast('Category title is required.', 'error');
      return;
    }
    const formData = new FormData();
    formData.append('title', this.catTitle.trim());
    formData.append('subtitle', this.catSubtitle.trim());
    formData.append('accentColor', this.catAccent);
    if (this.catImageFile) {
      formData.append('image', this.catImageFile);
    }

    try {
      if (this.editingCategoryId()) {
        await this.api.updateCategory(this.editingCategoryId()!, formData);
        this.showToast('Category updated.');
      } else {
        await this.api.createCategory(formData);
        this.showToast('New category created.');
      }
      this.resetCategoryForm();
      await this.loadAllData();
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Failed to save category.', 'error');
    }
  }

  async deleteCategory(cat: PlantCategorySummary): Promise<void> {
    if (!confirm(`Delete category "${cat.title}"?`)) {
      return;
    }
    try {
      await this.api.deleteCategory(cat.id);
      this.showToast(`Deleted "${cat.title}".`);
      await this.loadAllData();
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Failed to delete category.', 'error');
    }
  }

  async addSubcategory(categoryId: string): Promise<void> {
    const name = (this.newSubInputs[categoryId] || '').trim();
    if (!name) return;
    try {
      await this.api.addSubcategory(categoryId, name);
      this.newSubInputs[categoryId] = '';
      this.showToast(`Added subcategory "${name}".`);
      await this.loadAllData();
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Failed to add subcategory.', 'error');
    }
  }

  async deleteSubcategory(categoryId: string, sub: PlantSubcategory): Promise<void> {
    if (!confirm(`Remove subcategory "${sub.name}"?`)) {
      return;
    }
    try {
      await this.api.deleteSubcategory(categoryId, sub.id);
      this.showToast(`Removed "${sub.name}".`);
      await this.loadAllData();
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Failed to remove subcategory.', 'error');
    }
  }

  // ---- Gallery Handlers ----
  onGalleryFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.galleryImageFile = file;
    if (file) {
      const reader = new FileReader();
      reader.onload = () => (this.galleryImagePreview = String(reader.result || ''));
      reader.readAsDataURL(file);
    }
  }

  async uploadGalleryPhoto(): Promise<void> {
    if (!this.galleryImageFile) {
      this.showToast('Select a photo file to upload.', 'error');
      return;
    }
    const formData = new FormData();
    formData.append('image', this.galleryImageFile);
    formData.append('title', this.galleryTitle.trim() || 'Nursery Moment');
    formData.append('category', this.galleryCategory.trim() || 'Nursery Moments');
    formData.append('caption', this.galleryCaption.trim());

    try {
      await this.api.uploadGalleryPhoto(formData);
      this.galleryTitle = '';
      this.galleryCaption = '';
      this.galleryImageFile = null;
      this.galleryImagePreview = '';
      this.showToast('Gallery photo uploaded.');
      await this.loadAllData();
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Failed to upload photo.', 'error');
    }
  }

  async deleteGalleryPhoto(photo: GalleryPhoto): Promise<void> {
    if (!confirm(`Delete gallery photo "${photo.title}"?`)) {
      return;
    }
    try {
      await this.api.deleteGalleryPhoto(photo.id);
      this.showToast('Gallery photo deleted.');
      await this.loadAllData();
    } catch (err) {
      this.showToast(err instanceof Error ? err.message : 'Failed to delete photo.', 'error');
    }
  }

  // ---- Live API Diagnostics ----
  async testGoogleReviewsApi(): Promise<void> {
    this.googlePreviewStatus.set('Checking live Google Maps Reviews endpoint...');
    try {
      const res = await fetch(`${this.api.baseUrl}/google-reviews?refresh=1`);
      const data = await res.json();
      if (data.success) {
        this.googlePreviewStatus.set(
          `Connected! Rating: ${data.averageRating ?? 'N/A'} (${data.totalReviewCount ?? 0} total reviews, ${data.reviews?.length ?? 0} returned).`
        );
      } else {
        this.googlePreviewStatus.set(data.message || data.error || 'Not configured yet.');
      }
    } catch (err) {
      this.googlePreviewStatus.set(
        err instanceof Error ? `API unreachable: ${err.message}` : 'API unreachable.'
      );
    }
  }
}
