import { Component, OnInit, computed, signal } from '@angular/core';
import { SITE_CONFIG } from '../../config/site.config';
import { REAL_GOOGLE_REVIEWS } from '../../data/reviews.data';
import {
  FeaturableReviewItem,
  FeaturableWidgetPayload,
  GoogleReview,
} from '../../models/review.model';
import { IconComponent } from '../../shared/icon/icon.component';

export type GoogleReviewsMode = 'loading' | 'live-widget' | 'manual' | 'connect-cta';

const AVATAR_TONES: GoogleReview['avatarTone'][] = ['emerald', 'rose', 'gold', 'terracotta'];

@Component({
  selector: 'app-google-reviews',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './google-reviews.component.html',
  styleUrl: './google-reviews.component.scss',
})
export class GoogleReviewsComponent implements OnInit {
  readonly config = SITE_CONFIG;
  readonly stars = [1, 2, 3, 4, 5];

  readonly mode = signal<GoogleReviewsMode>('connect-cta');
  readonly reviews = signal<GoogleReview[]>([]);
  readonly averageRating = signal<string>(SITE_CONFIG.visitInfo.googleRatingScore.trim());
  readonly totalReviewsLabel = signal<string>(SITE_CONFIG.visitInfo.googleTotalReviewsLabel.trim());
  readonly profileUrl = signal<string>(
    SITE_CONFIG.visitInfo.googleReviewUrl.trim() || SITE_CONFIG.visitInfo.googleMapsUrl.trim()
  );

  readonly hasRatingScore = computed(() => this.averageRating().length > 0);

  ngOnInit(): void {
    const customApiUrl = this.config.visitInfo.googleReviewsApiUrl.trim();
    if (customApiUrl) {
      void this.loadReviewsFromEndpoint(customApiUrl);
      return;
    }

    const widgetId = this.config.visitInfo.featurableWidgetId.trim();
    if (widgetId) {
      void this.loadFeaturableReviews(widgetId);
      return;
    }

    const localBackendUrl = this.config.apiBaseUrl.trim();
    if (localBackendUrl) {
      void this.loadReviewsFromEndpoint(
        `${localBackendUrl.replace(/\/+$/, '')}/google-reviews`,
        true
      );
      return;
    }

    this.activateManualOrFallbackMode();
  }

  private activateManualOrFallbackMode(): void {
    if (REAL_GOOGLE_REVIEWS.length > 0) {
      this.reviews.set(REAL_GOOGLE_REVIEWS);
      this.mode.set('manual');
      return;
    }

    this.reviews.set([]);
    this.mode.set('connect-cta');
  }

  private async loadFeaturableReviews(widgetId: string): Promise<void> {
    const endpoint = `https://featurable.com/api/v1/widgets/${encodeURIComponent(widgetId)}`;
    await this.loadReviewsFromEndpoint(endpoint);
  }

  private async loadReviewsFromEndpoint(endpoint: string, silent = false): Promise<void> {
    if (!silent) {
      this.mode.set('loading');
    }
    try {
      const response = await fetch(endpoint);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const payload = (await response.json()) as FeaturableWidgetPayload;
      const source = payload.widget ?? payload;
      const mapped = (source.reviews ?? [])
        .slice(0, 8)
        .map((item, idx) => this.mapFeaturableReview(item, idx))
        .filter((rev): rev is GoogleReview => rev !== null);

      if (source.averageRating) {
        this.averageRating.set(Number(source.averageRating).toFixed(1));
      }
      if (source.totalReviewCount) {
        this.totalReviewsLabel.set(`${source.totalReviewCount} Google Maps Reviews`);
      }
      if (source.profileUrl) {
        this.profileUrl.set(source.profileUrl);
      }

      if (mapped.length > 0) {
        this.reviews.set(mapped);
        this.mode.set('live-widget');
        return;
      }
    } catch {
      // Gracefully fall back to pasted real reviews or clean Google Maps CTA.
    }

    this.activateManualOrFallbackMode();
  }

  private mapFeaturableReview(item: FeaturableReviewItem, index: number): GoogleReview | null {
    const reviewerName = item.author?.name?.trim() || item.reviewerName?.trim() || 'Google Local Guide';
    const comment = (item.text ?? item.comment ?? '').trim();
    const rating = Math.max(1, Math.min(5, Math.round(item.rating ?? item.starRating ?? 5)));

    if (!comment && !reviewerName) {
      return null;
    }

    return {
      id: item.id || `gbp-rev-${index + 1}`,
      reviewerName,
      initials: this.extractInitials(reviewerName),
      profilePhotoUrl: item.author?.profilePhotoUrl || undefined,
      rating,
      relativeTime: item.relativePublishTimeDescription?.trim() || 'Google Maps',
      comment: comment || `Rated ${rating}/5 stars on Google Maps.`,
      avatarTone: AVATAR_TONES[index % AVATAR_TONES.length],
    };
  }

  private extractInitials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 0) return 'G';
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
}
