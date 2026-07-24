// LIVE LINKS
export interface LiveLink {
  id: number;
  user_id: string;
  platform: 'onlyfans' | 'telegram' | 'whatsapp' | 'instagram' | 'twitch' | 'youtube' | 'tiktok';
  url: string;
  created_at: string;
}

export type LinkPlatform = 'onlyfans' | 'telegram' | 'whatsapp' | 'instagram' | 'twitch' | 'youtube' | 'tiktok';

export interface AddLinkRequest {
  platform: LinkPlatform;
  url: string;
}

// WISHLIST/METAS
export interface Wish {
  id: number;
  user_id: string;
  name: string;
  target_amount: number;
  current_amount: number;
  deadline?: string;
  icon?: string;
  progress: number; // 0-100
  created_at: string;
}

export interface AddWishRequest {
  name: string;
  target_amount: number;
  deadline?: Date;
  icon?: string;
}

export interface WishStats {
  total: number;
  completed: number;
  inProgress: number;
  totalSaved: number;
  averageProgress: number;
}

// COMMUNITY - AMIGAS
export interface Friendship {
  id: number;
  from_user_id: string;
  to_user_id: string;
  status: 'pending' | 'accepted' | 'blocked';
  created_at: string;
}

export interface Friend {
  id: string;
  username: string;
  email?: string;
  avatar?: string;
  status: 'pending' | 'accepted' | 'blocked';
}

// COMMUNITY - POSTS
export interface CommunityPost {
  id: number;
  user_id?: string;
  username: string;
  content: string;
  is_anonymous: boolean;
  category: PostCategory;
  likes_count: number;
  created_at: string;
}

export type PostCategory = 'seguranca' | 'dicas' | 'precos' | 'duvidas' | 'geral';

export interface PostComment {
  id: number;
  post_id: number;
  user_id: string;
  username: string;
  content: string;
  created_at: string;
}

// CHAT
export interface PrivateMessage {
  id: number;
  from_user_id: string;
  to_user_id: string;
  content: string;
  read_at?: string;
  created_at: string;
}

export interface Conversation {
  user_id: string;
  username: string;
  avatar?: string;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
}

export interface ChatMessage {
  id: number;
  from_user_id: string;
  to_user_id: string;
  content: string;
  timestamp: string;
  isRead: boolean;
}

// SHARED CLIENTS
export interface SharedClient {
  id: number;
  user_id: string;
  name: string;
  phone?: string;
  city?: string;
  price_range?: string;
  category: ClientCategory;
  rating?: number;
  notes?: string;
  created_at: string;
}

export type ClientCategory = 'evitar' | 'avaliar' | 'top_payer';

export interface ClientReview {
  id: number;
  client_id: number;
  user_id: string;
  rating: number;
  comment: string;
  created_at: string;
}

// UTILS
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface UseAsync<T> {
  data: T | null;
  loading: boolean;
  error: Error | null;
}
