export interface GoogleReview {
  id: string;
  reviewerName: string;
  initials: string;
  rating: 5 | 4;
  relativeTime: string;
  plantBought: string;
  comment: string;
  avatarTone: 'emerald' | 'rose' | 'terracotta' | 'gold';
}
