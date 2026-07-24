'use client';

import { useEffect, useState } from 'react';
import { liveLinkService } from '../services';
import { LiveLink, LinkPlatform, UseAsync } from '../types';

export function useLiveLinks(userId: string) {
  const [links, setLinks] = useState<LiveLink[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchLinks = async () => {
    setLoading(true);
    const result = await liveLinkService.getLiveLinks(userId);
    if (result.success) {
      setLinks(result.data || []);
    } else {
      setError(new Error(result.error || 'Erro ao carregar links'));
    }
    setLoading(false);
  };

  useEffect(() => {
    if (userId) fetchLinks();
  }, [userId]);

  const addLink = async (platform: LinkPlatform, url: string) => {
    const result = await liveLinkService.addLiveLink(userId, platform, url);
    if (result.success && result.data) {
      setLinks([...links, result.data]);
    }
  };

  const deleteLink = async (id: number) => {
    await liveLinkService.deleteLiveLink(id);
    setLinks(links.filter(l => l.id !== id));
  };

  const updateLink = async (id: number, url: string) => {
    const result = await liveLinkService.updateLiveLink(id, url);
    if (result.success && result.data) {
      setLinks(links.map(l => l.id === id ? result.data : l));
    }
  };

  return { links, addLink, deleteLink, updateLink, loading, error, refetch: fetchLinks };
}
