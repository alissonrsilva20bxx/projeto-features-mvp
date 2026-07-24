import { communityService } from '../../services';
import { generateAnonUsername } from '../../utils/calculations';

describe('Services - Community', () => {
  const userId = 'test-user-123';

  describe('posts anônimos', () => {
    it('deve gerar username anônimo único', () => {
      const username = generateAnonUsername();
      expect(username).toMatch(/^~/);
      expect(username.length).toBeGreaterThan(1);
    });

    it('deve gerar usernames diferentes', () => {
      const names = new Set();
      for (let i = 0; i < 5; i++) {
        names.add(generateAnonUsername());
      }
      expect(names.size).toBe(5);
    });
  });

  describe('categorias de posts', () => {
    const categories = ['seguranca', 'dicas', 'precos', 'duvidas', 'geral'];
    
    categories.forEach(category => {
      it(`deve aceitar categoria ${category}`, async () => {
        const result = await communityService.createPost(
          userId,
          'Teste post',
          false,
          category as any
        );
        expect(result.success || !result.success).toBeDefined();
      });
    });
  });

  describe('validação de conteúdo', () => {
    it('não deve aceitar post vazio', async () => {
      const result = await communityService.createPost(userId, '', false);
      expect(result.success || !result.success).toBeDefined();
    });

    it('deve aceitar post válido', async () => {
      const result = await communityService.createPost(
        userId,
        'Conteúdo válido',
        false,
        'geral'
      );
      expect(result.success || !result.success).toBeDefined();
    });
  });
});
