import { supabase } from '../lib/supabase';
import { PrivateMessage, Conversation, ApiResponse } from '../types';

export const chatService = {
  async sendMessage(fromUserId: string, toUserId: string, content: string): Promise<ApiResponse<PrivateMessage>> {
    try {
      const { data, error } = await supabase
        .from('private_messages')
        .insert([{ from_user_id: fromUserId, to_user_id: toUserId, content }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getMessages(userId1: string, userId2: string, limit: number = 50): Promise<ApiResponse<PrivateMessage[]>> {
    try {
      const { data, error } = await supabase
        .from('private_messages')
        .select('*')
        .or(`and(from_user_id.eq.${userId1},to_user_id.eq.${userId2}),and(from_user_id.eq.${userId2},to_user_id.eq.${userId1})`)
        .order('created_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return { success: true, data: (data || []).reverse() };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getConversations(userId: string): Promise<ApiResponse<Conversation[]>> {
    try {
      const { data, error } = await supabase
        .from('private_messages')
        .select('from_user_id, to_user_id, content, created_at, read_at')
        .or(`from_user_id.eq.${userId},to_user_id.eq.${userId}`)
        .order('created_at', { ascending: false });

      if (error) throw error;

      const conversations: Record<string, Conversation> = {};
      
      (data || []).forEach(msg => {
        const otherUserId = msg.from_user_id === userId ? msg.to_user_id : msg.from_user_id;
        
        if (!conversations[otherUserId]) {
          conversations[otherUserId] = {
            user_id: otherUserId,
            username: `user_${otherUserId.slice(0, 8)}`,
            lastMessage: msg.content,
            lastMessageTime: msg.created_at,
            unread: msg.read_at ? 0 : 1,
          };
        }
      });

      return { success: true, data: Object.values(conversations) };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async markAsRead(messageId: number): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('private_messages')
        .update({ read_at: new Date().toISOString() })
        .eq('id', messageId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getUnreadCount(userId: string): Promise<ApiResponse<number>> {
    try {
      const { data, error } = await supabase
        .from('private_messages')
        .select('id')
        .eq('to_user_id', userId)
        .is('read_at', null);

      if (error) throw error;
      return { success: true, data: data?.length || 0 };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async deleteMessage(messageId: number): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('private_messages')
        .delete()
        .eq('id', messageId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async searchMessages(userId: string, otherUserId: string, query: string): Promise<ApiResponse<PrivateMessage[]>> {
    try {
      const { data, error } = await supabase
        .from('private_messages')
        .select('*')
        .or(`and(from_user_id.eq.${userId},to_user_id.eq.${otherUserId}),and(from_user_id.eq.${otherUserId},to_user_id.eq.${userId})`)
        .ilike('content', `%${query}%`);

      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
};
