# User Guide

## Status deste guia

Este documento descreve o fluxo funcional esperado quando as páginas e os componentes das fases de UI forem mesclados. No snapshot atual, services, hooks, tipos e banco estão disponíveis, mas `src/app/` e a navegação ainda não estão presentes. Nomes exatos de botões ou menus podem mudar na integração.

## Primeiros passos (fluxo planejado)

1. Abra a aplicação.
2. Entre ou crie sua conta.
3. Use a navegação principal para acessar Links, Metas, Comunidade, Chat e Clientes.
4. Não compartilhe informações sensíveis em posts públicos.

Algumas telas podem ainda não estar disponíveis até a fase de páginas ser integrada.

## Live Links

Use esta área para reunir links de plataformas externas.

### Adicionar

1. Abra **Links**.
2. Selecione **Adicionar link**.
3. Escolha a plataforma.
4. Informe uma URL completa, iniciando com `https://`.
5. Salve.

Plataformas aceitas: OnlyFans, Telegram, WhatsApp, Instagram, Twitch, YouTube e TikTok.

### Atualizar ou excluir

- Use **Editar** para trocar a URL.
- Use **Excluir** para remover o link.
- Confirme a exclusão quando solicitado; ela não pode ser desfeita pela interface atual.

## Wishlist e metas

### Criar uma meta

1. Abra **Metas**.
2. Selecione **Nova meta**.
3. Informe nome e valor desejado.
4. Opcionalmente escolha ícone e prazo.
5. Salve.

### Acompanhar progresso

- Registre o valor total já guardado.
- O sistema calcula automaticamente o percentual entre 0% e 100%.
- O dashboard resume metas totais, concluídas, em andamento e valor guardado.
- A estimativa de trabalhos depende de um valor médio informado pela experiência que consumir o service.

## Comunidade

### Amizades

1. Abra **Amigas**.
2. Selecione **Adicionar**.
3. Informe o email exato da pessoa.
4. Aguarde a aceitação.

Solicitações recebidas podem ser aceitas ou recusadas.

> A busca por email depende de uma operação segura no servidor. Se “Adicionar amiga” falhar mesmo com email válido, consulte `TROUBLESHOOTING.md`.

### Feed

1. Abra **Comunidade**.
2. Selecione **Publicar**.
3. Escolha uma categoria:
   - Segurança;
   - Dicas;
   - Preços;
   - Dúvidas;
   - Geral.
4. Digite a mensagem.
5. Marque **Publicar anonimamente** se não quiser exibir seu nome.
6. Publique.

Você pode curtir posts. Uma publicação anônima oculta o nome na interface, mas o banco ainda pode manter `user_id` para moderação e segurança.

## Chat privado

1. Abra **Chat**.
2. Escolha uma conversa.
3. Digite a mensagem.
4. Selecione **Enviar**.

A lista exibe a última mensagem e um indicador não lido por conversa. No código atual esse indicador é binário (`0` ou `1`), não a contagem exata de todas as mensagens pendentes. Ao abrir/selecionar uma mensagem recebida, ela pode ser marcada como lida.

Limitações atuais:

- não há indicador “digitando”;
- não há anexos;
- a atualização em tempo real requer subscription Supabase Realtime, ainda não presente no service atual;
- recarregar a tela busca novamente o histórico.

## Clientes compartilhados

Categorias:

- 🔴 **Evitar**: registro com alerta relevante;
- 🟡 **Avaliar**: informações insuficientes ou experiência inconclusiva;
- 🟢 **Top payer**: experiência positiva de pagamento.

Ao registrar um cliente:

1. use uma identificação suficiente para sua rede, evitando exposição desnecessária;
2. escolha a categoria;
3. informe cidade, faixa de preço, avaliação e observações apenas quando necessário;
4. descreva fatos, não suposições;
5. não publique dados de documentos, endereço residencial ou dados financeiros.

O schema e os tipos dessa feature existem, mas o service/hook ainda precisa ser integrado.

## Privacidade e segurança

- Compartilhe o mínimo de dados pessoais necessário.
- Não exponha service role keys, senhas ou tokens.
- Em situação de risco imediato, use os canais locais de emergência.
- Denuncie conteúdo abusivo ao canal de suporte definido pela operação.
- Revise posts anônimos: anonimato visual não significa ausência de auditoria técnica.

## Sair (fluxo planejado)

Use **Sair** no menu da conta. Em computador compartilhado, feche também o navegador.
