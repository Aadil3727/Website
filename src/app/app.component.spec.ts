import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { GoogleReviewsComponent } from './components/google-reviews/google-reviews.component';
import { InstagramFeedComponent } from './components/instagram-feed/instagram-feed.component';
import { parseInstagramEmbedItems } from './data/instagram.data';
import { HomePageComponent } from './pages/home/home-page.component';
import { CatalogService } from './services/catalog.service';
import { CommerceAdapterService } from './services/commerce-adapter.service';

describe('Abad Nursery & Farm Dynamic App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomePageComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render the public home page with all sections and admin link', () => {
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelector('h1')?.textContent).toContain('Abad Nursery & Farm');
    expect(compiled.querySelector('#story')).toBeTruthy();
    expect(compiled.querySelector('#categories')).toBeTruthy();
    expect(compiled.querySelector('#plants')).toBeTruthy();
    expect(compiled.querySelector('#gallery')).toBeTruthy();
    expect(compiled.querySelector('#instagram')).toBeTruthy();
    expect(compiled.querySelector('#reviews')).toBeTruthy();
    expect(compiled.querySelector('#visit')).toBeTruthy();
    expect(compiled.querySelector('a[href="/admin"]')).toBeTruthy();
  });

  it('should run in view-only offline mode without any Add to Cart buttons', () => {
    const commerce = TestBed.inject(CommerceAdapterService);
    expect(commerce.mode).toBe('view-only');
    expect(commerce.canAddToCart()).toBeFalse();

    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).not.toContain('Add to Basket');
    expect(text).not.toContain('Add to Cart');
  });

  it('should filter by Indoor/Outdoor category and nested subcategory', () => {
    const catalog = TestBed.inject(CatalogService);
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    catalog.setCategory('outdoor');
    fixture.detectChanges();
    expect(catalog.activeSubcategories().length).toBeGreaterThan(0);
    expect(catalog.filteredPlants().every((p) => p.category === 'outdoor')).toBeTrue();

    catalog.setSubcategory('roses-flowers');
    fixture.detectChanges();
    expect(catalog.filteredPlants().length).toBeGreaterThan(0);
    expect(catalog.filteredPlants().every((p) => p.subcategory === 'roses-flowers')).toBeTrue();

    const subChips = (fixture.nativeElement as HTMLElement).querySelectorAll('.subfilter-chip');
    expect(subChips.length).toBeGreaterThan(1);
  });

  it('should include Instagram and Facebook links for @abadnursery and zero fake Instagram images by default', () => {
    spyOn(window, 'fetch').and.rejectWith(new Error('offline test'));
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('a')).map((a) => a.getAttribute('href') ?? '');

    expect(links).toContain('https://www.instagram.com/abadnursery/');
    expect(links).toContain('https://www.facebook.com/abadnursery/');
    expect(compiled.querySelectorAll('.ig-card').length).toBe(0);
    expect(compiled.querySelector('.ig-empty-showcase')).toBeTruthy();
  });

  it('should show zero fake Google reviews or fake rating score when unconfigured', () => {
    spyOn(window, 'fetch').and.rejectWith(new Error('offline test'));
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(compiled.querySelectorAll('.review-card').length).toBe(0);
    expect(compiled.querySelector('.reviews-empty-showcase')).toBeTruthy();
    expect(compiled.querySelector('.google-badge__score')).toBeNull();
  });

  it('should parse Google Reviews API / Featurable responses cleanly', async () => {
    const mockFetch = spyOn(window, 'fetch').and.callFake(async () =>
      new Response(
        JSON.stringify({
          success: true,
          averageRating: 4.8,
          totalReviewCount: 142,
          profileUrl: 'https://maps.google.com/?cid=12345',
          reviews: [
            {
              id: 'r1',
              author: { name: 'Amina Khan' },
              rating: 5,
              relativePublishTimeDescription: '1 week ago',
              text: 'Great collection of healthy roses.',
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const fixture = TestBed.createComponent(GoogleReviewsComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    await (component as unknown as { loadReviewsFromEndpoint: (url: string) => Promise<void> }).loadReviewsFromEndpoint(
      'http://localhost:3001/api/google-reviews'
    );
    fixture.detectChanges();

    expect(mockFetch).toHaveBeenCalled();
    expect(component.mode()).toBe('live-widget');
    expect(component.averageRating()).toBe('4.8');
    expect(component.totalReviewsLabel()).toBe('142 Google Maps Reviews');
    expect(component.reviews()[0].reviewerName).toBe('Amina Khan');
  });

  it('should parse real Instagram API responses cleanly', async () => {
    const mockFetch = spyOn(window, 'fetch').and.callFake(async () =>
      new Response(
        JSON.stringify({
          username: 'abadnursery',
          posts: [
            {
              id: 'ig-101',
              caption: 'Fresh rose batch today',
              mediaType: 'IMAGE',
              mediaUrl: 'https://example.com/rose.jpg',
              permalink: 'https://www.instagram.com/p/C8xAbCd123/',
              timestamp: new Date().toISOString(),
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const fixture = TestBed.createComponent(InstagramFeedComponent);
    fixture.detectChanges();
    const component = fixture.componentInstance;
    await (component as unknown as { loadBeholdFeed: (url: string) => Promise<void> }).loadBeholdFeed(
      'http://localhost:3001/api/instagram'
    );
    fixture.detectChanges();

    expect(mockFetch).toHaveBeenCalled();
    expect(component.mode()).toBe('live-feed');
    expect(component.posts()[0].caption).toBe('Fresh rose batch today');
  });

  it('should parse real Instagram post and reel URLs cleanly', () => {
    const items = parseInstagramEmbedItems([
      'https://www.instagram.com/p/C8xAbCd123/?igsh=xyz',
      'https://www.instagram.com/reel/D1yEfGh456/',
      'https://example.com/not-instagram',
    ]);

    expect(items.length).toBe(2);
    expect(items[0].shortcode).toBe('C8xAbCd123');
    expect(items[0].permalink).toBe('https://www.instagram.com/p/C8xAbCd123/');
    expect(items[1].shortcode).toBe('D1yEfGh456');
  });

  it('should open plant details modal and gallery lightbox cleanly', () => {
    const catalog = TestBed.inject(CatalogService);
    const fixture = TestBed.createComponent(HomePageComponent);
    fixture.detectChanges();

    const firstPlant = catalog.filteredPlants()[0];
    catalog.openPlantDetails(firstPlant);
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.modal-card')?.textContent).toContain(
      firstPlant.name
    );

    catalog.closePlantDetails();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.modal-card')).toBeNull();

    const tiles = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('.gallery-tile');
    expect(tiles.length).toBeGreaterThanOrEqual(6);
    tiles[0].click();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.lightbox')).toBeTruthy();
  });
});
