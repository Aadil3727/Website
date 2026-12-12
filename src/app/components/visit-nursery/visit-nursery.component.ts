import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-visit-nursery',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './visit-nursery.component.html',
  styleUrl: './visit-nursery.component.scss',
})
export class VisitNurseryComponent {
  readonly config = SITE_CONFIG;

  readonly visitPerks = [
    'Walk our shade houses & open beds to inspect plants firsthand',
    'Get personalized pot pairing & sunlight guidance at no extra charge',
    'Offline-only showroom today — handpick fresh plants directly at the farm',
  ];

  get whatsappHref(): string {
    const num = this.config.visitInfo.whatsappNumber.replace(/\D/g, '');
    return num ? `https://wa.me/${num}` : '';
  }

  get phoneHref(): string {
    const raw = this.config.visitInfo.phoneDisplay.trim();
    return raw ? `tel:${raw.replace(/\s+/g, '')}` : '';
  }
}
