'use client';

import { useEffect, useState } from 'react';
import { chatService } from '../services';
import { PrivateMessage, Conversation } from '../types';

export function useChat(userId: string, otherUserId?: string) {
  const [messages, setMessages] = useState<PrivateMessage[]>([]);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const fetchConversations = async () => {
    const result = await chatService.getConversations(userId);
    if (result.success) {
      setConversations(result.data || []);
    }
  };

  const fetchMessages = async () => {
    if (!otherUserId) return;
    setLoading(true);
    const result = await chatService.getMessages(userId, otherUserId);
    if (result.success) {
      setMessages(result.data || []);
    } else {
      setError(new Error(result.error || 'Erro ao carregar mensagens'));
    }
    setLoading(false);
  };

  const fetchUnreadCount = async () => {
    const result = await chatService.getUnreadCount(userId);
    if (result.success) {
      setUnreadCount(result.data || 0);
    }
  };

  useEffect(() => {
    if (userId) {
      fetchConversations();
      fetchUnreadCount();
    }
  }, [userId]);

  useEffect(() => {
    if (userId && otherUserId) {
      fetchMessages();
    }
  }, [userId, otherUserId]);

  const sendMessage = async (toUserId: string, content: string) => {
    const result = await chatService.sendMessage(userId, toUserId, content);
    if (result.success && result.data) {
      setMessages([...messages, result.data]);
      await fetchConversations();
    }
  };

  const markAsRead = async (messageId: number) => {
    await chatService.markAsRead(messageId);
    await fetchMessages();
  };

  return { messages, conversations, sendMessage, markAsRead, loading, error, unreadCount };
}
