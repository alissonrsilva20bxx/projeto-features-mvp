'use client';

import { useEffect, useState } from 'react';
import { wishlistService } from '../services';
import { Wish, WishStats, AddWishRequest } from '../types';

export function useWishlist(userId: string) {
  const [wishes, setWishes] = useState<Wish[]>([]);
  const [stats, setStats] = useState<WishStats | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchWishes = async () => {
    setLoading(true);
    const result = await wishlistService.getWishes(userId);
    if (result.success && result.data) {
      setWishes(result.data);
      const wishStats = await wishlistService.getWishStats(result.data);
      setStats(wishStats);
    } else {
      setError(new Error(result.error || 'Erro ao carregar metas'));
    }
    setLoading(false);
  };

  useEffect(() => {
    if (userId) fetchWishes();
  }, [userId]);

  const addWish = async (name: string, targetAmount: number, deadline?: Date, icon?: string) => {
    const result = await wishlistService.addWish(userId, { name, target_amount: targetAmount, deadline, icon });
    if (result.success && result.data) {
      setWishes([...wishes, result.data]);
    }
  };

  const updateProgress = async (id: number, amount: number) => {
    const result = await wishlistService.updateWishProgress(id, amount);
    if (result.success && result.data) {
      setWishes(wishes.map(w => w.id === id ? result.data : w));
    }
  };

  const deleteWish = async (id: number) => {
    await wishlistService.deleteWish(id);
    setWishes(wishes.filter(w => w.id !== id));
  };

  const getProgress = (id: number) => {
    return wishes.find(w => w.id === id)?.progress || 0;
  };

  return { wishes, stats, addWish, updateProgress, deleteWish, getProgress, loading, error };
}
