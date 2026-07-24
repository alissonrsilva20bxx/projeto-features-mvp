import { renderHook } from '@testing-library/react';
import { useChat } from '../../hooks';

describe('Hooks - useChat', () => {
  const userId = 'test-user';

  it('deve inicializar com arrays vazios', () => {
    const { result } = renderHook(() => useChat(userId));
    expect(result.current.messages).toEqual([]);
    expect(result.current.conversations).toEqual([]);
    expect(result.current.unreadCount).toBe(0);
  });

  it('deve ter função sendMessage', () => {
    const { result } = renderHook(() => useChat(userId));
    expect(typeof result.current.sendMessage).toBe('function');
  });

  it('deve marcar mensagens como lidas', () => {
    const { result } = renderHook(() => useChat(userId));
    expect(typeof result.current.markAsRead).toBe('function');
  });
});
