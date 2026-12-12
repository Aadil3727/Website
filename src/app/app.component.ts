import { Component } from '@angular/core';
import { BrandStoryComponent } from './components/brand-story/brand-story.component';
import { FooterComponent } from './components/footer/footer.component';
import { GalleryShowcaseComponent } from './components/gallery-showcase/gallery-showcase.component';
import { GoogleReviewsComponent } from './components/google-reviews/google-reviews.component';
import { HeroBannerComponent } from './components/hero-banner/hero-banner.component';
import { InstagramFeedComponent } from './components/instagram-feed/instagram-feed.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { PlantCatalogComponent } from './components/plant-catalog/plant-catalog.component';
import { PlantCategoriesComponent } from './components/plant-categories/plant-categories.component';
import { PlantDetailModalComponent } from './components/plant-detail-modal/plant-detail-modal.component';
import { VisitNurseryComponent } from './components/visit-nursery/visit-nursery.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroBannerComponent,
    BrandStoryComponent,
    PlantCategoriesComponent,
    PlantCatalogComponent,
    PlantDetailModalComponent,
    GalleryShowcaseComponent,
    InstagramFeedComponent,
    GoogleReviewsComponent,
    VisitNurseryComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {}
