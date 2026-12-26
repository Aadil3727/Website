export interface InstagramPost {
  id: string;
  image: string;
  caption: string;
  tag: string;
  postedLabel: string;
  permalink: string;
  isVideo?: boolean;
}

export interface InstagramEmbedItem {
  id: string;
  permalink: string;
  shortcode: string;
}

export interface BeholdPostSize {
  mediaUrl: string;
  width: number;
  height: number;
}

export interface BeholdPost {
  id: string;
  permalink: string;
  caption?: string;
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  mediaUrl?: string | null;
  thumbnailUrl?: string | null;
  timestamp: string;
  sizes?: {
    small?: BeholdPostSize;
    medium?: BeholdPostSize;
    large?: BeholdPostSize;
    full?: BeholdPostSize;
  };
}

export interface BeholdFeedResponse {
  username?: string;
  profilePictureUrl?: string;
  posts: BeholdPost[];
}
