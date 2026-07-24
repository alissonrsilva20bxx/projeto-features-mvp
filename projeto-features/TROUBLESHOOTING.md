# Troubleshooting

## Diagnóstico rápido

Execute na raiz `projeto-features/`:

```bash
node --version
npm --version
npm install
npm test -- --runInBand
npm run build
```

Não envie `.env.local`, tokens ou service role keys em tickets e logs.

## `next: command not found`

**Causa:** a dependência Next.js ainda não foi integrada ou `node_modules` está ausente.

**Solução:**

1. confirme que a fase de páginas foi mesclada;
2. confira `next` em `package.json`;
3. execute `npm install`;
4. rode `npm run build`.

## `Supabase credentials not configured`

**Causa:** `NEXT_PUBLIC_SUPABASE_URL` ou `NEXT_PUBLIC_SUPABASE_ANON_KEY` ausente.

**Solução:**

```bash
cp .env.example .env.local
```

Preencha as duas variáveis e reinicie o servidor. Na Vercel, configure-as em cada ambiente e gere novo deployment.

## `Invalid API key` ou `Failed to fetch`

- confira se URL e key pertencem ao mesmo projeto;
- remova espaços e aspas indevidas;
- confirme que o projeto Supabase não está pausado;
- teste a rede e extensões de bloqueio;
- não use service role no lugar da anon key do browser.

## `new row violates row-level security policy`

**Causa:** RLS está habilitado, mas não há policy compatível com a operação ou sessão.

**Solução:**

1. confirme que o usuário está autenticado;
2. confira `auth.uid()` e o `user_id` enviado;
3. crie policies de `SELECT`, `INSERT`, `UPDATE` e `DELETE` conforme `DATABASE.md`;
4. lembre que updates normalmente também precisam de policy de `SELECT`;
5. teste com duas contas.

Não desabilite RLS como solução de produção.

## Listas vazias sem erro

- confirme a sessão;
- confira se o `userId` passado ao hook é o ID autenticado;
- inspecione a tabela no Supabase;
- valide policies de `SELECT`;
- confira se os registros estão no projeto/ambiente correto.

## “Adicionar amiga” falha

O código atual usa `supabase.auth.admin.listUsers()` no browser. APIs Admin exigem service role e não devem ser expostas ao client.

Correção de arquitetura:

1. crie Server Action, Route Handler ou função Supabase;
2. mantenha a service role somente no servidor;
3. aceite o email como entrada;
4. retorne apenas o ID necessário, sem expor a lista de usuários;
5. aplique rate limiting e auditoria.

## Mensagens não aparecem em tempo real

O hook atual busca mensagens ao montar, mas não registra canal Supabase Realtime.

- recarregue/refaça a consulta;
- confirme que a mensagem existe e a policy permite leitura;
- para tempo real, implemente subscription em `private_messages` e remova-a no cleanup do hook.

## Unread count incorreto

- confira se `read_at` foi preenchido;
- valide se apenas o destinatário pode marcar como lida;
- confirme que `getUnreadCount` recebe o ID do usuário atual;
- revise registros antigos com `read_at = null`.

## Likes perdidos ou contagem incorreta

`likePost` faz leitura e atualização em duas chamadas. Curtidas concorrentes podem sobrescrever valores.

Crie uma função PostgreSQL/RPC atômica que incremente/decremente `likes_count` e limite a operação por usuário.

## URL rejeitada

Use URL absoluta:

```text
https://exemplo.com/perfil
```

Entradas como `instagram.com/perfil` não possuem protocolo e são inválidas para `new URL()`.

## Progresso da meta inesperado

- `target_amount` precisa ser maior que zero;
- `current_amount` deve ser não negativo;
- confira separador decimal convertido pela UI;
- adicione constraints no banco para evitar valores inválidos.

## Testes não encontram módulos

```bash
rm -rf node_modules
npm ci
npm test -- --runInBand
```

No Windows PowerShell:

```powershell
Remove-Item node_modules -Recurse -Force
npm ci
npm test -- --runInBand
```

Se não existir `package-lock.json`, use `npm install` e versione o lockfile.

## Erros de build na Vercel

1. confira **Root Directory**: deve apontar para `projeto-features`;
2. compare a versão Node local com a Vercel;
3. rode `npm run build` localmente;
4. confira variáveis em Production/Preview;
5. abra Build Logs e corrija o primeiro erro, não os erros derivados;
6. faça redeploy após alterar variáveis.

## Dados de um usuário visíveis para outro

Trate como incidente de segurança:

1. suspenda o acesso afetado;
2. revise imediatamente todas as policies;
3. confirme que queries usam a sessão autenticada;
4. rotacione chaves expostas;
5. preserve logs para investigação;
6. teste isolamento com duas contas antes de reabrir.

## Service role key foi exposta

1. rotacione a chave no Supabase imediatamente;
2. remova-a do Git e do histórico quando aplicável;
3. gere novo deployment;
4. revise logs e acessos;
5. mantenha o segredo apenas no servidor.
