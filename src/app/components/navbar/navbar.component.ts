import { Component, HostListener, signal } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { IconComponent } from '../../shared/icon/icon.component';

interface NavLinkItem {
  label: string;
  href: string;
}

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent {
  readonly config = SITE_CONFIG;
  readonly isMenuOpen = signal(false);
  readonly isScrolled = signal(false);

  readonly navLinks: NavLinkItem[] = [
    { label: 'About', href: '#story' },
    { label: 'Collections', href: '#categories' },
    { label: 'Plants', href: '#plants' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Instagram', href: '#instagram' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Visit Us', href: '#visit' },
  ];

  @HostListener('window:scroll')
  onWindowScroll(): void {
    this.isScrolled.set(window.scrollY > 24);
  }

  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
