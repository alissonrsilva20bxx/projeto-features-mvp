import { supabase } from '../lib/supabase';
import { Wish, WishStats, AddWishRequest, ApiResponse } from '../types';
import { calculateWishProgress, calculateRemainingAmount, estimateJobsNeeded } from '../utils/calculations';

export const wishlistService = {
  async addWish(userId: string, req: AddWishRequest): Promise<ApiResponse<Wish>> {
    try {
      const { data, error } = await supabase
        .from('user_wishes')
        .insert([{
          user_id: userId,
          name: req.name,
          target_amount: req.target_amount,
          current_amount: 0,
          deadline: req.deadline,
          icon: req.icon || '🎁',
          progress: 0,
        }])
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getWishes(userId: string): Promise<ApiResponse<Wish[]>> {
    try {
      const { data, error } = await supabase
        .from('user_wishes')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return { success: true, data: data || [] };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getWish(id: number): Promise<ApiResponse<Wish>> {
    try {
      const { data, error } = await supabase
        .from('user_wishes')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async updateWishProgress(id: number, newAmount: number): Promise<ApiResponse<Wish>> {
    try {
      const { data: wish, error: fetchError } = await supabase
        .from('user_wishes')
        .select('target_amount')
        .eq('id', id)
        .single();

      if (fetchError) throw fetchError;

      const progress = calculateWishProgress(newAmount, wish.target_amount);

      const { data, error } = await supabase
        .from('user_wishes')
        .update({ current_amount: newAmount, progress })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async updateWish(id: number, updates: Partial<Wish>): Promise<ApiResponse<Wish>> {
    try {
      const { data, error } = await supabase
        .from('user_wishes')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return { success: true, data };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async deleteWish(id: number): Promise<ApiResponse<void>> {
    try {
      const { error } = await supabase
        .from('user_wishes')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return { success: true };
    } catch (error) {
      return { success: false, error: String(error) };
    }
  },

  async getWishStats(wishes: Wish[]): Promise<WishStats> {
    const completed = wishes.filter(w => w.progress === 100).length;
    const inProgress = wishes.filter(w => w.progress > 0 && w.progress < 100).length;
    const totalSaved = wishes.reduce((sum, w) => sum + w.current_amount, 0);
    const averageProgress = wishes.length > 0
      ? Math.round(wishes.reduce((sum, w) => sum + w.progress, 0) / wishes.length)
      : 0;

    return { total: wishes.length, completed, inProgress, totalSaved, averageProgress };
  },

  getRemainingAmount(wish: Wish): number {
    return calculateRemainingAmount(wish.current_amount, wish.target_amount);
  },

  estimateJobsNeeded(wish: Wish, avgJobValue: number): number {
    return estimateJobsNeeded(wish.current_amount, wish.target_amount, avgJobValue);
  },
};
