import { supabase } from '../lib/supabase';
import { LiveLink, LinkPlatform, ApiResponse } from '../types';

export const liveLinkService = {
  async addLiveLink(userId: string, platform: LinkPlatform, url: string): Promise<ApiResponse<LiveLink>> {
    try {
      if (!isValidUrl(url)) throw new Error('URL inválida');
      
      const { data, error } = await supabase
        .from('user_links')
        .insert([{ user_id: userId, platform, url }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getLiveLinks(userId: string): Promise<ApiResponse<LiveLink[]>> {
    try {
      const { data, error } = await supabase
        .from('user_links')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getLiveLink(id: number): Promise<ApiResponse<LiveLink>> {
    try {
      const { data, error } = await supabase
        .from('user_links')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async updateLiveLink(id: number, url: string): Promise<ApiResponse<LiveLink>> {
    try {
      if (!isValidUrl(url)) throw new Error('URL inválida');

      const { data, error } = await supabase
        .from('user_links')
        .update({ url })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async deleteLiveLink(id: number): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('user_links')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async deleteUserLinks(userId: string): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('user_links')
        .delete()
        .eq('user_id', userId);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },
};

function isValidUrl(url: string): boolean {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}
