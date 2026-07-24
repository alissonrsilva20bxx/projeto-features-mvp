import { supabase } from '../lib/supabase';
import { Friend, CommunityPost, PostComment, PostCategory, ApiResponse } from '../types';
import { generateAnonUsername } from '../utils/calculations';

export const communityService = {
  // FRIENDSHIPS
  async addFriend(fromUserId: string, toUserEmail: string): Promise<ApiResponse<Friend>> {
    try {
      const { data: user } = await supabase.auth.admin.listUsers();
      const toUser = user?.users.find(u => u.email === toUserEmail);
      
      if (!toUser) throw new Error('Usuária não encontrada');

      const { data, error } = await supabase
        .from('friendships')
        .insert([{ from_user_id: fromUserId, to_user_id: toUser.id, status: 'pending' }])
        .select()
        .single();

      if (error) throw error;
      
      return { success: true, data: { id: toUser.id, username: toUserEmail, status: 'pending' } };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async acceptFriendship(friendshipId: number): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('friendships')
        .update({ status: 'accepted' })
        .eq('id', friendshipId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async rejectFriendship(friendshipId: number): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('friendships')
        .delete()
        .eq('id', friendshipId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getFriends(userId: string): Promise<ApiResponse<Friend[]>> {
    try {
      const { data, error } = await supabase
        .from('friendships')
        .select('*')
        .eq('from_user_id', userId)
        .eq('status', 'accepted');

      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getPendingRequests(userId: string): Promise<ApiResponse<Friend[]>> {
    try {
      const { data, error } = await supabase
        .from('friendships')
        .select('*')
        .eq('to_user_id', userId)
        .eq('status', 'pending');

      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  // POSTS
  async createPost(userId: string, content: string, isAnonymous: boolean = false, category: PostCategory = 'geral'): Promise<ApiResponse<CommunityPost>> {
    try {
      const username = isAnonymous ? generateAnonUsername() : 'usuario';

      const { data, error } = await supabase
        .from('community_posts')
        .insert([{ user_id: userId, username, content, is_anonymous: isAnonymous, category }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getPosts(limit: number = 50): Promise<ApiResponse<CommunityPost[]>> {
    try {
      const { data, error } = await supabase
        .from('community_posts')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getPost(id: number): Promise<ApiResponse<CommunityPost>> {
    try {
      const { data, error } = await supabase
        .from('community_posts')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async deletePost(id: number): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('community_posts')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async likePost(postId: number): Promise<ApiResponse<void>> {
    try {
      const { data: post } = await supabase
        .from('community_posts')
        .select('likes_count')
        .eq('id', postId)
        .single();

      const { error } = await supabase
        .from('community_posts')
        .update({ likes_count: (post?.likes_count || 0) + 1 })
        .eq('id', postId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async unlikePost(postId: number): Promise<ApiResponse<void>> {
    try {
      const { data: post } = await supabase
        .from('community_posts')
        .select('likes_count')
        .eq('id', postId)
        .single();

      const { error } = await supabase
        .from('community_posts')
        .update({ likes_count: Math.max(0, (post?.likes_count || 1) - 1) })
        .eq('id', postId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
};
