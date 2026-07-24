# Setup Guide

## Pré-requisitos

- Git;
- Node.js 20 LTS ou superior;
- npm 10 ou superior;
- conta no Supabase;
- projeto Supabase criado.

Confira as versões:

```bash
git --version
node --version
npm --version
```

## 1. Clonar

```bash
git clone https://github.com/alissonrsilva20bxx/projeto-features-mvp.git
cd projeto-features-mvp/projeto-features
```

## 2. Instalar dependências

```bash
npm install
```

Para instalações reproduzíveis em CI, use `npm ci` quando `package-lock.json` estiver versionado.

## 3. Criar o banco

1. Acesse o dashboard do Supabase.
2. Crie um projeto e guarde a senha do banco.
3. Abra **SQL Editor**.
4. Copie e execute `src/db/schema.sql`.
5. Confirme no **Table Editor** a criação de:
   - `user_links`;
   - `user_wishes`;
   - `friendships`;
   - `private_messages`;
   - `community_posts`;
   - `shared_clients`.

O script ativa RLS, mas não cria policies. Sem policies, o client público não consegue acessar as tabelas. Crie e revise as policies de `DATABASE.md` antes de testar as features.

## 4. Configurar variáveis

Copie o exemplo:

```bash
cp .env.example .env.local
```

No Windows PowerShell:

```powershell
Copy-Item .env.example .env.local
```

Preencha:

```dotenv
NEXT_PUBLIC_SUPABASE_URL=https://SEU-PROJETO.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=SUA_ANON_KEY
```

Onde encontrar:

- URL e anon key: Supabase → Project Settings → API;
O client atual não usa `SUPABASE_SERVICE_ROLE_KEY`. Só configure essa chave se uma futura função exclusivamente server-side exigir acesso administrativo. Nesse caso, mantenha-a sem prefixo `NEXT_PUBLIC_`, fora do browser e restrita ao ambiente servidor.

Não faça commit de `.env.local`.

## 5. Configurar autenticação

No Supabase:

1. Abra **Authentication → Providers**.
2. Habilite Email ou o provider desejado.
3. Configure **URL Configuration**:
   - desenvolvimento: `http://localhost:3000`;
   - produção: domínio final da Vercel.
4. Crie pelo menos dois usuários de teste para amizades e chat.

## 6. Validar a base

```bash
npm test -- --runInBand
npm run test:coverage
```

Os testes cobrem utils, services e hooks. Eles usam mocks e não substituem um teste integrado contra um projeto Supabase.

## 7. Rodar localmente

```bash
npm run dev
```

Abra `http://localhost:3000`.

## Gate da aplicação web

No snapshot documentado, `package.json` declara scripts Next.js, mas ainda não inclui a dependência `next`, `tsconfig.json` nem `src/app/`. Se essas partes ainda não tiverem sido mescladas pela fase de UI:

1. não tente fazer deploy;
2. aguarde/mescle a implementação das páginas;
3. confirme que `next` está em `dependencies`;
4. execute `npm run build`;
5. só prossiga quando o build terminar sem erros.

Não adicione versões arbitrárias no ambiente de produção; use as versões definidas pelo branch de integração.

## Checklist

- [ ] Dependências instaladas.
- [ ] `.env.local` preenchido e ignorado pelo Git.
- [ ] Seis tabelas criadas.
- [ ] RLS ativado e policies criadas.
- [ ] Authentication configurado.
- [ ] Usuários de teste criados.
- [ ] Testes passando.
- [ ] `npm run build` passando.
- [ ] App abrindo em `localhost:3000`.
