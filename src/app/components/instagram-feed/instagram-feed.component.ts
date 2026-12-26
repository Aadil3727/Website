import { DOCUMENT } from '@angular/common';
import { AfterViewChecked, Component, OnInit, inject, signal } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { LOCAL_INSTAGRAM_PHOTOS } from '../../data/instagram-manifest.generated';
import { REAL_INSTAGRAM_POST_URLS, parseInstagramEmbedItems } from '../../data/instagram.data';
import {
  BeholdFeedResponse,
  BeholdPost,
  InstagramEmbedItem,
  InstagramPost,
} from '../../models/instagram.model';
import { IconComponent } from '../../shared/icon/icon.component';

declare global {
  interface Window {
    instgrm?: {
      Embeds?: {
        process: () => void;
      };
    };
  }
}

export type InstagramDisplayMode = 'loading' | 'live-feed' | 'embeds' | 'local' | 'connect-cta';

@Component({
  selector: 'app-instagram-feed',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './instagram-feed.component.html',
  styleUrl: './instagram-feed.component.scss',
})
export class InstagramFeedComponent implements OnInit, AfterViewChecked {
  private readonly doc = inject(DOCUMENT);
  readonly config = SITE_CONFIG;

  readonly mode = signal<InstagramDisplayMode>('connect-cta');
  readonly posts = signal<InstagramPost[]>([]);
  readonly embedItems = signal<InstagramEmbedItem[]>(
    parseInstagramEmbedItems(REAL_INSTAGRAM_POST_URLS)
  );

  private embedsProcessed = false;

  ngOnInit(): void {
    const explicitUrl =
      this.config.social.instagramApiUrl.trim() || this.config.social.beholdJsonFeedUrl.trim();
    if (explicitUrl) {
      void this.loadBeholdFeed(explicitUrl, false);
      return;
    }

    const localBackendUrl = this.config.apiBaseUrl.trim();
    if (localBackendUrl) {
      void this.loadBeholdFeed(`${localBackendUrl.replace(/\/+$/, '')}/instagram`, true);
      return;
    }

    this.activateStaticOrFallbackMode();
  }

  ngAfterViewChecked(): void {
    if (this.mode() === 'embeds' && !this.embedsProcessed && this.embedItems().length > 0) {
      this.embedsProcessed = true;
      this.ensureInstagramEmbedScript();
    }
  }

  private activateStaticOrFallbackMode(): void {
    if (this.embedItems().length > 0) {
      this.mode.set('embeds');
      return;
    }

    if (LOCAL_INSTAGRAM_PHOTOS.length > 0) {
      this.posts.set(LOCAL_INSTAGRAM_PHOTOS);
      this.mode.set('local');
      return;
    }

    this.mode.set('connect-cta');
  }

  private async loadBeholdFeed(feedUrl: string, silent = false): Promise<void> {
    if (!silent) {
      this.mode.set('loading');
    }
    try {
      const response = await fetch(feedUrl);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as BeholdFeedResponse;
      const mapped = (data.posts ?? [])
        .slice(0, 6)
        .map((post) => this.mapBeholdPost(post))
        .filter((post): post is InstagramPost => post !== null);

      if (mapped.length > 0) {
        this.posts.set(mapped);
        this.mode.set('live-feed');
        return;
      }
    } catch {
      // Gracefully fall back to official embeds, local photos, or profile CTA.
    }

    this.activateStaticOrFallbackMode();
  }

  private mapBeholdPost(post: BeholdPost): InstagramPost | null {
    const isVideo = post.mediaType === 'VIDEO';
    const image = isVideo
      ? post.thumbnailUrl || post.sizes?.medium?.mediaUrl || ''
      : post.sizes?.medium?.mediaUrl || post.mediaUrl || post.thumbnailUrl || '';

    if (!image) {
      return null;
    }

    return {
      id: post.id,
      image,
      caption: post.caption?.trim() || `Fresh update from @${this.config.social.instagramHandle}`,
      tag: isVideo ? 'Instagram Reel' : `@${this.config.social.instagramHandle}`,
      postedLabel: this.formatPostDate(post.timestamp),
      permalink: post.permalink,
      isVideo,
    };
  }

  private formatPostDate(isoTimestamp: string): string {
    const parsed = new Date(isoTimestamp);
    if (Number.isNaN(parsed.getTime())) {
      return 'Instagram';
    }
    const diffDays = Math.floor((Date.now() - parsed.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays <= 0) return 'Today';
    if (diffDays === 1) return '1d ago';
    if (diffDays < 30) return `${diffDays}d ago`;
    return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  }

  private ensureInstagramEmbedScript(): void {
    const existing = this.doc.querySelector<HTMLScriptElement>(
      'script[src*="instagram.com/embed.js"]'
    );
    if (existing) {
      window.instgrm?.Embeds?.process();
      return;
    }

    const script = this.doc.createElement('script');
    script.async = true;
    script.src = 'https://www.instagram.com/embed.js';
    script.onload = () => {
      window.instgrm?.Embeds?.process();
    };
    this.doc.body.appendChild(script);
  }
}
