import { Component, HostListener, computed, inject, signal } from '@angular/core';
import { GalleryPhoto } from '../../models/gallery.model';
import { CatalogService } from '../../services/catalog.service';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-gallery-showcase',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './gallery-showcase.component.html',
  styleUrl: './gallery-showcase.component.scss',
})
export class GalleryShowcaseComponent {
  private readonly catalog = inject(CatalogService);
  readonly allPhotos = this.catalog.galleryPhotos;
  readonly activeCategory = signal<string>('All');
  readonly activeLightboxIndex = signal<number | null>(null);

  readonly categories = computed<string[]>(() => {
    const unique = Array.from(new Set(this.allPhotos().map((p) => p.category)));
    return ['All', ...unique];
  });

  readonly visiblePhotos = computed<GalleryPhoto[]>(() => {
    const selected = this.activeCategory();
    if (selected === 'All') {
      return this.allPhotos();
    }
    return this.allPhotos().filter((photo) => photo.category === selected);
  });

  readonly activeLightboxPhoto = computed<GalleryPhoto | null>(() => {
    const idx = this.activeLightboxIndex();
    const list = this.visiblePhotos();
    if (idx === null || idx < 0 || idx >= list.length) {
      return null;
    }
    return list[idx];
  });

  setCategory(category: string): void {
    this.activeCategory.set(category);
    this.activeLightboxIndex.set(null);
  }

  openLightbox(index: number): void {
    this.activeLightboxIndex.set(index);
  }

  closeLightbox(): void {
    this.activeLightboxIndex.set(null);
  }

  prevPhoto(): void {
    const idx = this.activeLightboxIndex();
    const total = this.visiblePhotos().length;
    if (idx === null || total === 0) return;
    this.activeLightboxIndex.set((idx - 1 + total) % total);
  }

  nextPhoto(): void {
    const idx = this.activeLightboxIndex();
    const total = this.visiblePhotos().length;
    if (idx === null || total === 0) return;
    this.activeLightboxIndex.set((idx + 1) % total);
  }

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (this.activeLightboxIndex() === null) return;
    if (event.key === 'Escape') this.closeLightbox();
    if (event.key === 'ArrowLeft') this.prevPhoto();
    if (event.key === 'ArrowRight') this.nextPhoto();
  }
}
