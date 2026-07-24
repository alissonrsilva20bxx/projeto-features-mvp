import { renderHook } from '@testing-library/react';
import { useCommunity } from '../../hooks';

describe('Hooks - useCommunity', () => {
  const userId = 'test-user';

  it('deve inicializar com estado vazio', () => {
    const { result } = renderHook(() => useCommunity(userId));
    expect(result.current.friends).toEqual([]);
    expect(result.current.posts).toEqual([]);
    expect(result.current.pendingRequests).toEqual([]);
  });

  it('deve ter funções para gerenciar amigas', () => {
    const { result } = renderHook(() => useCommunity(userId));
    expect(typeof result.current.addFriend).toBe('function');
    expect(typeof result.current.acceptFriendship).toBe('function');
    expect(typeof result.current.rejectFriendship).toBe('function');
  });

  it('deve ter funções para posts', () => {
    const { result } = renderHook(() => useCommunity(userId));
    expect(typeof result.current.createPost).toBe('function');
    expect(typeof result.current.likePost).toBe('function');
  });
});
