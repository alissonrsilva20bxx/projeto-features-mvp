'use client';

import { useEffect, useState } from 'react';
import { communityService } from '../services';
import { Friend, CommunityPost, PostCategory } from '../types';

export function useCommunity(userId: string) {
  const [friends, setFriends] = useState<Friend[]>([]);
  const [pendingRequests, setPendingRequests] = useState<Friend[]>([]);
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchFriends = async () => {
    setLoading(true);
    const friendsResult = await communityService.getFriends(userId);
    const pendingResult = await communityService.getPendingRequests(userId);
    
    if (friendsResult.success) setFriends(friendsResult.data || []);
    if (pendingResult.success) setPendingRequests(pendingResult.data || []);
    
    setLoading(false);
  };

  const fetchPosts = async () => {
    const result = await communityService.getPosts(50);
    if (result.success) {
      setPosts(result.data || []);
    } else {
      setError(new Error(result.error || 'Erro ao carregar posts'));
    }
  };

  useEffect(() => {
    if (userId) {
      fetchFriends();
      fetchPosts();
    }
  }, [userId]);

  const addFriend = async (email: string) => {
    await communityService.addFriend(userId, email);
  };

  const acceptFriendship = async (friendshipId: number) => {
    await communityService.acceptFriendship(friendshipId);
    await fetchFriends();
  };

  const rejectFriendship = async (friendshipId: number) => {
    await communityService.rejectFriendship(friendshipId);
    await fetchFriends();
  };

  const createPost = async (content: string, isAnonymous: boolean = false, category: PostCategory = 'geral') => {
    const result = await communityService.createPost(userId, content, isAnonymous, category);
    if (result.success) {
      await fetchPosts();
    }
  };

  const getPosts = async () => {
    await fetchPosts();
  };

  const likePost = async (postId: number) => {
    await communityService.likePost(postId);
    await fetchPosts();
  };

  return { friends, pendingRequests, posts, addFriend, acceptFriendship, rejectFriendship, createPost, getPosts, likePost, loading, error };
}
