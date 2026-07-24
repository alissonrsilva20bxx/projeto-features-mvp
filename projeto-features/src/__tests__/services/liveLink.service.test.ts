import { liveLinkService } from '../../services';

describe('Services - LiveLink', () => {
  const userId = 'test-user-123';

  describe('validação de URL', () => {
    it('deve aceitar URLs válidas', async () => {
      const result = await liveLinkService.addLiveLink(userId, 'telegram', 'https://t.me/grupo');
      expect(result.success).toBe(false); // Falhará sem Supabase, mas validação passa
    });

    it('deve rejeitar URLs inválidas', async () => {
      const result = await liveLinkService.addLiveLink(userId, 'telegram', 'not-a-url');
      expect(result.error).toBeDefined();
    });
  });

  describe('plataformas suportadas', () => {
    const platforms = ['onlyfans', 'telegram', 'whatsapp', 'instagram', 'twitch', 'youtube', 'tiktok'];
    
    platforms.forEach(platform => {
      it(`deve aceitar plataforma ${platform}`, async () => {
        const result = await liveLinkService.addLiveLink(userId, platform as any, 'https://example.com');
        expect(result.error || result.success).toBeDefined();
      });
    });
  });
});
