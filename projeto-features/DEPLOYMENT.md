# Deployment

## Arquitetura de produção

- aplicação React/Next.js na Vercel;
- PostgreSQL, Auth e API de dados no Supabase;
- variáveis separadas para Development, Preview e Production.

## Pré-deploy

Não publique enquanto algum item falhar:

```bash
npm ci
npm test -- --runInBand
npm run build
```

Checklist:

- [ ] `next` está instalado e o App Router foi integrado.
- [ ] `package-lock.json` está versionado.
- [ ] Testes e build passam.
- [ ] Schema foi aplicado.
- [ ] Policies RLS foram criadas e testadas.
- [ ] `addFriend` não usa API Admin no browser.
- [ ] Service role key não aparece no bundle do client.
- [ ] URLs de autenticação incluem Preview e Production.

## Supabase

### 1. Criar projeto

Crie um projeto separado para produção. Não reutilize o banco de desenvolvimento.

### 2. Aplicar banco

Para o setup inicial, execute `src/db/schema.sql` pelo SQL Editor e adicione as policies descritas em `DATABASE.md`.

Para equipes, prefira migrations:

```bash
supabase login
supabase link
supabase db push
```

Coordene para que apenas um fluxo publique migrations por vez.

### 3. Configurar Auth

Em **Authentication → URL Configuration**:

- Site URL: URL de produção;
- Redirect URLs: domínio de produção e URLs de Preview necessárias.

### 4. Obter credenciais

Copie:

- Project URL;
- anon/publishable key.

A service role key só deve existir em funções servidor que realmente precisem dela.

## Vercel pelo GitHub

1. Acesse Vercel e selecione **Add New → Project**.
2. Importe o repositório GitHub.
3. Selecione a raiz correta:
   - se o repositório mantiver a pasta aninhada, defina **Root Directory** como `projeto-features`;
   - não use a raiz externa por engano.
4. Confirme framework Next.js.
5. Adicione em **Settings → Environment Variables**:

```text
NEXT_PUBLIC_SUPABASE_URL
NEXT_PUBLIC_SUPABASE_ANON_KEY
```

6. Aplique as variáveis a Production, Preview e Development conforme seus projetos Supabase.
7. Não adicione `SUPABASE_SERVICE_ROLE_KEY` ao client. Se uma função server-side precisar dela, marque-a como segredo e restrinja o uso a módulos servidor.
8. Faça o deploy.

Alterações em variáveis só entram em novos deployments; redeploy após modificá-las.

## Vercel CLI

```bash
npm install --global vercel
vercel login
vercel link
vercel env add NEXT_PUBLIC_SUPABASE_URL production
vercel env add NEXT_PUBLIC_SUPABASE_ANON_KEY production
vercel
vercel --prod
```

- `vercel` cria Preview;
- `vercel --prod` cria Production;
- `vercel env pull` baixa variáveis de desenvolvimento para uso local.

## Pós-deploy

Teste com pelo menos duas contas:

1. login e logout;
2. criar, editar e excluir link;
3. criar e atualizar meta;
4. enviar, aceitar e recusar amizade;
5. publicar e curtir post;
6. enviar, receber e marcar mensagem como lida;
7. garantir que uma conta não veja dados privados da outra;
8. validar logs da Vercel e Supabase sem dados sensíveis.

## Rollback

Aplicação:

- use o rollback/redeploy da Vercel para voltar a um deployment saudável;
- não presuma que rollback do frontend reverte o banco.

Banco:

- escreva migrations compatíveis com versões anterior e nova da aplicação;
- mantenha backup antes de alterações destrutivas;
- use uma migration de correção; não edite histórico já aplicado.

## Ambientes recomendados

| Ambiente | Branch | Vercel | Supabase |
|---|---|---|---|
| Development | local | Development | projeto dev/local |
| Preview | feature branches | Preview | projeto staging |
| Production | `main` | Production | projeto production |

Evite apontar previews não confiáveis para o banco de produção.

## Referências oficiais

- [Vercel: Environment Variables](https://vercel.com/docs/environment-variables)
- [Vercel: Next.js](https://vercel.com/frameworks/nextjs)
- [Supabase: Database Migrations](https://supabase.com/docs/guides/deployment/database-migrations)
- [Supabase: Row Level Security](https://supabase.com/docs/guides/database/postgres/row-level-security)
