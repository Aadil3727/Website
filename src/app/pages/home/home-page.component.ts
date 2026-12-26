import { Component, OnInit, inject } from '@angular/core';
import { BrandStoryComponent } from '../../components/brand-story/brand-story.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { GalleryShowcaseComponent } from '../../components/gallery-showcase/gallery-showcase.component';
import { GoogleReviewsComponent } from '../../components/google-reviews/google-reviews.component';
import { HeroBannerComponent } from '../../components/hero-banner/hero-banner.component';
import { InstagramFeedComponent } from '../../components/instagram-feed/instagram-feed.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { PlantCatalogComponent } from '../../components/plant-catalog/plant-catalog.component';
import { PlantCategoriesComponent } from '../../components/plant-categories/plant-categories.component';
import { PlantDetailModalComponent } from '../../components/plant-detail-modal/plant-detail-modal.component';
import { VisitNurseryComponent } from '../../components/visit-nursery/visit-nursery.component';
import { CatalogService } from '../../services/catalog.service';

@Component({
  selector: 'app-home-page',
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
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent implements OnInit {
  private readonly catalog = inject(CatalogService);

  ngOnInit(): void {
    void this.catalog.refreshFromApi();
  }
}
