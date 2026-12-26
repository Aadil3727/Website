import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-hero-banner',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './hero-banner.component.html',
  styleUrl: './hero-banner.component.scss',
})
export class HeroBannerComponent {
  readonly config = SITE_CONFIG;

  readonly highlights = [
    { icon: 'sprout' as const, label: 'Farm-Acclimated Saplings' },
    { icon: 'sun' as const, label: 'Roses, Indoor & Fruit Stock' },
    { icon: 'map-pin' as const, label: 'Walk-In Offline Selection' },
    {
      icon: 'star' as const,
      label: SITE_CONFIG.visitInfo.googleRatingScore
        ? `${SITE_CONFIG.visitInfo.googleRatingScore}★ Google Maps Reviews`
        : 'Google Business Reviews',
    },
  ];
}
