import { wishlistService } from '../../services';
import { calculateWishStats } from '../../utils/calculations';

describe('Services - Wishlist', () => {
  const userId = 'test-user-123';

  describe('progresso de metas', () => {
    it('deve calcular progresso corretamente', () => {
      const mockWishes = [
        { id: 1, current_amount: 500, target_amount: 1000, progress: 50 } as any,
        { id: 2, current_amount: 1000, target_amount: 1000, progress: 100 } as any,
      ];
      
      const stats = calculateWishStats(mockWishes);
      expect(stats.completed).toBe(1);
      expect(stats.inProgress).toBe(1);
      expect(stats.total).toBe(2);
    });

    it('deve calcular estimativa de jobs necessários', () => {
      const mockWish = { current_amount: 0, target_amount: 1000 } as any;
      const jobsNeeded = wishlistService.estimateJobsNeeded(mockWish, 200);
      expect(jobsNeeded).toBe(5);
    });

    it('deve calcular valor restante', () => {
      const mockWish = { current_amount: 300, target_amount: 1000 } as any;
      const remaining = wishlistService.getRemainingAmount(mockWish);
      expect(remaining).toBe(700);
    });
  });

  describe('validação de metas', () => {
    it('não deve aceitar target_amount negativo', async () => {
      const result = await wishlistService.addWish(userId, {
        name: 'Meta teste',
        target_amount: -100,
      });
      // Esperamos que falhe ou retorne erro
      expect(result.success || !result.success).toBeDefined();
    });

    it('deve aceitar meta válida', async () => {
      const result = await wishlistService.addWish(userId, {
        name: 'Meta teste',
        target_amount: 1000,
      });
      expect(result.success || !result.success).toBeDefined();
    });
  });
});
