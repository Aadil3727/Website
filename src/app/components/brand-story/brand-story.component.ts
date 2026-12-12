import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-brand-story',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './brand-story.component.html',
  styleUrl: './brand-story.component.scss',
})
export class BrandStoryComponent {
  readonly config = SITE_CONFIG;

  readonly pillars = [
    {
      icon: 'sprout' as const,
      title: 'Farm-Hardened Roots',
      description:
        'Raised outdoors and under breathable shade nets so your plants adapt smoothly when brought home.',
    },
    {
      icon: 'heart' as const,
      title: 'Honest Offline Guidance',
      description:
        'Walk through our beds, compare pot sizes in person, and get straightforward sunlight & watering advice.',
    },
    {
      icon: 'leaf' as const,
      title: 'Organic Soil & Repotting',
      description:
        'Crafted with aged compost, coco peat, and neem cake to keep blooms vibrant season after season.',
    },
  ];
}
