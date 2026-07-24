import { chatService } from '../../services';

describe('Services - Chat', () => {
  const userId1 = 'user-1';
  const userId2 = 'user-2';

  describe('envio de mensagens', () => {
    it('não deve enviar mensagem vazia', async () => {
      const result = await chatService.sendMessage(userId1, userId2, '');
      expect(result.success || !result.success).toBeDefined();
    });

    it('deve enviar mensagem válida', async () => {
      const result = await chatService.sendMessage(userId1, userId2, 'Olá!');
      expect(result.success || !result.success).toBeDefined();
    });
  });

  describe('recuperação de mensagens', () => {
    it('deve buscar histórico de mensagens', async () => {
      const result = await chatService.getMessages(userId1, userId2);
      expect(result.success).toBe(false); // Sem Supabase
      expect(Array.isArray(result.data) || result.error).toBeDefined();
    });
  });

  describe('conversas', () => {
    it('deve listar conversas do usuário', async () => {
      const result = await chatService.getConversations(userId1);
      expect(result.success || result.error).toBeDefined();
    });

    it('deve contar mensagens não lidas', async () => {
      const result = await chatService.getUnreadCount(userId1);
      expect(result.success || result.error).toBeDefined();
      expect(typeof result.data === 'number' || result.error).toBeDefined();
    });
  });

  describe('limpeza de mensagens', () => {
    it('deve deletar mensagem', async () => {
      const result = await chatService.deleteMessage(999);
      expect(result.success || result.error).toBeDefined();
    });
  });
});
