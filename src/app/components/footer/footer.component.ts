import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../config/site.config';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, IconComponent],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  readonly config = SITE_CONFIG;
  readonly currentYear = new Date().getFullYear();

  readonly quickLinks = [
    { label: 'Our Story', href: '#story' },
    { label: 'Collections', href: '#categories' },
    { label: 'Plant Showcase', href: '#plants' },
    { label: 'Farm Gallery', href: '#gallery' },
    { label: 'Instagram Feed', href: '#instagram' },
    { label: 'Google Reviews', href: '#reviews' },
    { label: 'Visit Us', href: '#visit' },
  ];
}
