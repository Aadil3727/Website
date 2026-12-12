import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { CatalogService } from './services/catalog.service';
import { CommerceAdapterService } from './services/commerce-adapter.service';

describe('Abad Nursery & Farm Showcase App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app shell and render all key sections', () => {
    const fixture = TestBed.createComponent(AppComponent);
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
  });

  it('should run in view-only offline mode without any Add to Cart buttons', () => {
    const commerce = TestBed.inject(CommerceAdapterService);
    expect(commerce.mode).toBe('view-only');
    expect(commerce.canAddToCart()).toBeFalse();

    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).not.toContain('Add to Basket');
    expect(text).not.toContain('Add to Cart');
  });

  it('should include Instagram and Facebook links for @abadnursery', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const links = Array.from(compiled.querySelectorAll('a')).map((a) => a.getAttribute('href') ?? '');

    expect(links).toContain('https://www.instagram.com/abadnursery/');
    expect(links).toContain('https://www.facebook.com/abadnursery/');
  });

  it('should filter plant catalog by category and open plant details modal', () => {
    const catalog = TestBed.inject(CatalogService);
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();

    catalog.setCategory('indoor-greens');
    fixture.detectChanges();
    const cards = (fixture.nativeElement as HTMLElement).querySelectorAll('app-plant-card');
    expect(cards.length).toBeGreaterThan(0);
    expect(catalog.filteredPlants().every((p) => p.category === 'indoor-greens')).toBeTrue();

    const firstPlant = catalog.filteredPlants()[0];
    catalog.openPlantDetails(firstPlant);
    fixture.detectChanges();

    const modal = (fixture.nativeElement as HTMLElement).querySelector('.modal-card');
    expect(modal?.textContent).toContain(firstPlant.name);

    catalog.closePlantDetails();
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.modal-card')).toBeNull();
  });

  it('should render auto-synced gallery photos and open/close the lightbox', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const tiles = compiled.querySelectorAll<HTMLButtonElement>('.gallery-tile');
    expect(tiles.length).toBeGreaterThanOrEqual(6);

    tiles[0].click();
    fixture.detectChanges();
    expect(compiled.querySelector('.lightbox')).toBeTruthy();

    const closeBtn = compiled.querySelector<HTMLButtonElement>('.lightbox__close');
    closeBtn?.click();
    fixture.detectChanges();
    expect(compiled.querySelector('.lightbox')).toBeNull();
  });
});
