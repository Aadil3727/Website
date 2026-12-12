import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { GOOGLE_REVIEWS } from '../../data/reviews.data';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-google-reviews',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './google-reviews.component.html',
  styleUrl: './google-reviews.component.scss',
})
export class GoogleReviewsComponent {
  readonly config = SITE_CONFIG;
  readonly reviews = GOOGLE_REVIEWS;
  readonly stars = [1, 2, 3, 4, 5];
}
