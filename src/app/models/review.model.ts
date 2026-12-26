export interface GoogleReview {
  id: string;
  reviewerName: string;
  initials: string;
  profilePhotoUrl?: string;
  rating: number;
  relativeTime: string;
  plantBought?: string;
  comment: string;
  avatarTone: 'emerald' | 'rose' | 'terracotta' | 'gold';
}

export interface FeaturableReviewAuthor {
  name?: string;
  profilePhotoUrl?: string;
}

export interface FeaturableReviewItem {
  id: string;
  author?: FeaturableReviewAuthor;
  reviewerName?: string;
  rating?: number;
  starRating?: number;
  relativePublishTimeDescription?: string;
  text?: string;
  comment?: string;
}

export interface FeaturableWidgetPayload {
  success?: boolean;
  averageRating?: number;
  totalReviewCount?: number;
  profileUrl?: string;
  reviews?: FeaturableReviewItem[];
  widget?: {
    averageRating?: number;
    totalReviewCount?: number;
    profileUrl?: string;
    reviews?: FeaturableReviewItem[];
  };
}
