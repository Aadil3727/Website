import { Component } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { INSTAGRAM_POSTS } from '../../data/instagram.data';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-instagram-feed',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './instagram-feed.component.html',
  styleUrl: './instagram-feed.component.scss',
})
export class InstagramFeedComponent {
  readonly config = SITE_CONFIG;
  readonly posts = INSTAGRAM_POSTS;
}
