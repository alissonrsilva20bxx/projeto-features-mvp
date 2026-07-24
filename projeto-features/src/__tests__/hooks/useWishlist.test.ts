import { renderHook } from '@testing-library/react';
import { useWishlist } from '../../hooks';

describe('Hooks - useWishlist', () => {
  const userId = 'test-user';

  it('deve inicializar com arrays vazios', () => {
    const { result } = renderHook(() => useWishlist(userId));
    expect(result.current.wishes).toEqual([]);
  });

  it('deve ter funções de CRUD para metas', () => {
    const { result } = renderHook(() => useWishlist(userId));
    expect(typeof result.current.addWish).toBe('function');
    expect(typeof result.current.updateProgress).toBe('function');
    expect(typeof result.current.deleteWish).toBe('function');
  });

  it('deve retornar estatísticas', () => {
    const { result } = renderHook(() => useWishlist(userId));
    expect(result.current.stats).toBeNull();
  });
});
