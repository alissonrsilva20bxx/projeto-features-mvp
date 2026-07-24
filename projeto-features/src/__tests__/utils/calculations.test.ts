import {
  calculateWishProgress,
  calculateRemainingAmount,
  estimateJobsNeeded,
  formatCurrency,
  isValidEmail,
  isValidUrl,
  isValidBrazilianPhone,
  generateAnonUsername,
  truncateText,
  removeDuplicates,
  groupBy,
  calculateAverage,
} from '../../utils/calculations';

describe('Utils - Calculations', () => {
  describe('calculateWishProgress', () => {
    it('deve calcular 50% quando current é metade do target', () => {
      expect(calculateWishProgress(500, 1000)).toBe(50);
    });
    it('deve retornar 0 quando current é 0', () => {
      expect(calculateWishProgress(0, 1000)).toBe(0);
    });
    it('deve retornar 100 quando current >= target', () => {
      expect(calculateWishProgress(1000, 1000)).toBe(100);
    });
  });

  describe('formatCurrency', () => {
    it('deve formatar como BRL', () => {
      const formatted = formatCurrency(1000);
      expect(formatted).toContain('1.000');
    });
  });

  describe('isValidEmail', () => {
    it('deve aceitar emails válidos', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
    });
    it('deve rejeitar emails inválidos', () => {
      expect(isValidEmail('invalid')).toBe(false);
    });
  });

  describe('isValidUrl', () => {
    it('deve aceitar URLs válidas', () => {
      expect(isValidUrl('https://example.com')).toBe(true);
    });
    it('deve rejeitar URLs inválidas', () => {
      expect(isValidUrl('not a url')).toBe(false);
    });
  });

  describe('generateAnonUsername', () => {
    it('deve gerar username começando com ~', () => {
      const username = generateAnonUsername();
      expect(username).toMatch(/^~/);
    });
  });

  describe('removeDuplicates', () => {
    it('deve remover duplicatas', () => {
      expect(removeDuplicates([1, 2, 2, 3, 3, 3])).toEqual([1, 2, 3]);
    });
  });

  describe('calculateAverage', () => {
    it('deve calcular média corretamente', () => {
      expect(calculateAverage([10, 20, 30])).toBe(20);
    });
  });
});
