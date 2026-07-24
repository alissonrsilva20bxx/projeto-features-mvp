import { renderHook } from '@testing-library/react';
import { useLiveLinks } from '../../hooks';

describe('Hooks - useLiveLinks', () => {
  const userId = 'test-user';

  it('deve inicializar com estado vazio', () => {
    const { result } = renderHook(() => useLiveLinks(userId));
    expect(result.current.links).toEqual([]);
    expect(result.current.loading).toBe(false);
  });

  it('deve ter funções de CRUD', () => {
    const { result } = renderHook(() => useLiveLinks(userId));
    expect(typeof result.current.addLink).toBe('function');
    expect(typeof result.current.deleteLink).toBe('function');
    expect(typeof result.current.updateLink).toBe('function');
  });

  it('deve retornar métodos de controle', () => {
    const { result } = renderHook(() => useLiveLinks(userId));
    expect(result.current.refetch).toBeDefined();
    expect(result.current.error).toBeNull();
  });
});
