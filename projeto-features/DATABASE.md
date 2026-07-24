# Database

## Visão geral

O banco é PostgreSQL hospedado no Supabase. O schema versionado está em `src/db/schema.sql` e cria seis tabelas no schema `public`.

Todas referenciam `auth.users(id)` e usam `ON DELETE CASCADE`. Excluir uma conta remove seus registros relacionados.

## Diagrama

```mermaid
erDiagram
  AUTH_USERS ||--o{ USER_LINKS : possui
  AUTH_USERS ||--o{ USER_WISHES : possui
  AUTH_USERS ||--o{ FRIENDSHIPS : envia
  AUTH_USERS ||--o{ FRIENDSHIPS : recebe
  AUTH_USERS ||--o{ PRIVATE_MESSAGES : envia
  AUTH_USERS ||--o{ PRIVATE_MESSAGES : recebe
  AUTH_USERS ||--o{ COMMUNITY_POSTS : publica
  AUTH_USERS ||--o{ SHARED_CLIENTS : registra
```

## `user_links`

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | `BIGINT` | PK, identity |
| `user_id` | `UUID` | obrigatório, FK `auth.users` |
| `platform` | `VARCHAR(50)` | obrigatório |
| `url` | `TEXT` | obrigatório |
| `created_at` | `TIMESTAMP` | padrão `now()` |

Índice: `idx_user_links_user_id(user_id)`.

Valores usados pela aplicação em `platform`: `onlyfans`, `telegram`, `whatsapp`, `instagram`, `twitch`, `youtube`, `tiktok`.

## `user_wishes`

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | `BIGINT` | PK, identity |
| `user_id` | `UUID` | obrigatório, FK |
| `name` | `VARCHAR(255)` | obrigatório |
| `target_amount` | `DECIMAL(10,2)` | obrigatório |
| `current_amount` | `DECIMAL(10,2)` | padrão `0` |
| `deadline` | `DATE` | opcional |
| `icon` | `VARCHAR(10)` | opcional |
| `progress` | `INT` | padrão `0` |
| `created_at` | `TIMESTAMP` | padrão `now()` |

Índice: `idx_user_wishes_user_id(user_id)`.

Recomendação: adicionar checks para valores não negativos e progresso entre 0 e 100.

## `friendships`

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | `BIGINT` | PK, identity |
| `from_user_id` | `UUID` | obrigatório, remetente |
| `to_user_id` | `UUID` | obrigatório, destinatário |
| `status` | `VARCHAR(20)` | padrão `pending` |
| `created_at` | `TIMESTAMP` | padrão `now()` |

Índice atual: `idx_friendships_from(from_user_id)`.

Estados usados: `pending`, `accepted`, `blocked`. Recomenda-se índice adicional em `to_user_id`, check de status, `from_user_id <> to_user_id` e restrição de par único.

## `private_messages`

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | `BIGINT` | PK, identity |
| `from_user_id` | `UUID` | obrigatório, remetente |
| `to_user_id` | `UUID` | obrigatório, destinatário |
| `content` | `TEXT` | obrigatório |
| `read_at` | `TIMESTAMP` | opcional |
| `created_at` | `TIMESTAMP` | padrão `now()` |

Índice atual: `idx_messages_from(from_user_id)`. Para consultas de inbox e conversa, considere índices em `to_user_id` e nos pares de usuários com `created_at`.

## `community_posts`

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | `BIGINT` | PK, identity |
| `user_id` | `UUID` | opcional, FK |
| `username` | `VARCHAR(255)` | opcional |
| `content` | `TEXT` | obrigatório |
| `is_anonymous` | `BOOLEAN` | padrão `false` |
| `category` | `VARCHAR(50)` | opcional |
| `likes_count` | `INT` | padrão `0` |
| `created_at` | `TIMESTAMP` | padrão `now()` |

Índice: `idx_posts_user(user_id)`.

Categorias usadas: `seguranca`, `dicas`, `precos`, `duvidas`, `geral`.

## `shared_clients`

| Coluna | Tipo | Regra |
|---|---|---|
| `id` | `BIGINT` | PK, identity |
| `user_id` | `UUID` | obrigatório, FK |
| `name` | `VARCHAR(255)` | obrigatório |
| `phone` | `VARCHAR(20)` | opcional |
| `city` | `VARCHAR(100)` | opcional |
| `price_range` | `VARCHAR(100)` | opcional |
| `category` | `VARCHAR(50)` | padrão `avaliar` |
| `rating` | `DECIMAL(2,1)` | opcional |
| `notes` | `TEXT` | opcional |
| `created_at` | `TIMESTAMP` | padrão `now()` |

Categorias usadas: `evitar`, `avaliar`, `top_payer`. Recomenda-se check para rating entre 0 e 5 e índice em `user_id`.

## RLS

O schema executa `ENABLE ROW LEVEL SECURITY` nas seis tabelas, mas não cria policies. Isso significa que chamadas feitas com anon/authenticated não terão acesso até que policies sejam adicionadas.

### Policies para dados de propriedade

Modelo inicial para `user_links`:

```sql
create policy "users_select_own_links"
on public.user_links for select
to authenticated
using ((select auth.uid()) = user_id);

create policy "users_insert_own_links"
on public.user_links for insert
to authenticated
with check ((select auth.uid()) = user_id);

create policy "users_update_own_links"
on public.user_links for update
to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "users_delete_own_links"
on public.user_links for delete
to authenticated
using ((select auth.uid()) = user_id);
```

O mesmo isolamento pode ser aplicado às metas:

```sql
create policy "users_select_own_wishes"
on public.user_wishes for select to authenticated
using ((select auth.uid()) = user_id);

create policy "users_insert_own_wishes"
on public.user_wishes for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "users_update_own_wishes"
on public.user_wishes for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "users_delete_own_wishes"
on public.user_wishes for delete to authenticated
using ((select auth.uid()) = user_id);
```

Para `shared_clients`, o modelo atual não representa quais amigas podem receber um compartilhamento. A policy segura inicial limita tudo à autora:

```sql
create policy "users_select_own_clients"
on public.shared_clients for select to authenticated
using ((select auth.uid()) = user_id);

create policy "users_insert_own_clients"
on public.shared_clients for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "users_update_own_clients"
on public.shared_clients for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "users_delete_own_clients"
on public.shared_clients for delete to authenticated
using ((select auth.uid()) = user_id);
```

Essa policy protege os registros, mas ainda não implementa “compartilhar com amigas”. Para isso, adicione uma tabela de audiência/compartilhamento e uma policy que verifique amizade aceita.

### Policies para amizades

```sql
create policy "participants_select_friendships"
on public.friendships for select to authenticated
using (
  (select auth.uid()) = from_user_id
  or (select auth.uid()) = to_user_id
);

create policy "users_send_friend_requests"
on public.friendships for insert to authenticated
with check (
  (select auth.uid()) = from_user_id
  and from_user_id <> to_user_id
  and status = 'pending'
);

create policy "recipients_update_friend_requests"
on public.friendships for update to authenticated
using ((select auth.uid()) = to_user_id)
with check (
  (select auth.uid()) = to_user_id
  and status in ('accepted', 'blocked')
);

create policy "participants_delete_friendships"
on public.friendships for delete to authenticated
using (
  (select auth.uid()) = from_user_id
  or (select auth.uid()) = to_user_id
);
```

Para impedir alteração maliciosa de `from_user_id` em updates, exponha aceitação/rejeição por RPC e revogue update direto da tabela.

### Policies para mensagens

```sql
create policy "participants_select_messages"
on public.private_messages for select to authenticated
using (
  (select auth.uid()) = from_user_id
  or (select auth.uid()) = to_user_id
);

create policy "senders_insert_messages"
on public.private_messages for insert to authenticated
with check ((select auth.uid()) = from_user_id);

create policy "recipients_mark_messages_read"
on public.private_messages for update to authenticated
using ((select auth.uid()) = to_user_id)
with check ((select auth.uid()) = to_user_id);

create policy "senders_delete_messages"
on public.private_messages for delete to authenticated
using ((select auth.uid()) = from_user_id);
```

RLS decide linhas, não quais colunas podem ser alteradas. Em produção, restrinja o update a `read_at` por grants/RPC para impedir que o destinatário edite o conteúdo.

### Policies para posts

```sql
create policy "authenticated_read_posts"
on public.community_posts for select to authenticated
using (true);

create policy "users_create_posts"
on public.community_posts for insert to authenticated
with check ((select auth.uid()) = user_id);

create policy "authors_update_posts"
on public.community_posts for update to authenticated
using ((select auth.uid()) = user_id)
with check ((select auth.uid()) = user_id);

create policy "authors_delete_posts"
on public.community_posts for delete to authenticated
using ((select auth.uid()) = user_id);
```

O service atual de likes tenta atualizar uma publicação de outra pessoa, o que a policy segura acima bloqueia. Implemente likes com tabela própria (`post_likes`, chave única por usuário/post) ou RPC transacional `security definer`; não libere update geral de `likes_count`.

### Revisão obrigatória

Os blocos acima são uma base mínima, não substituem uma revisão de autorização. Em especial:

- amizades devem permitir acesso quando o usuário é remetente **ou** destinatário;
- mensagens devem permitir leitura quando o usuário é remetente **ou** destinatário, insert apenas como remetente e marcação como lida apenas pelo destinatário;
- posts exigem uma decisão de produto sobre feed autenticado, autoria e moderação;
- updates de likes devem usar RPC controlada para impedir alterações arbitrárias.

Policies são parte da autorização, não apenas configuração de desenvolvimento. Valide cada operação com dois usuários diferentes.

## Aplicação e migrações

Setup simples:

1. abra Supabase SQL Editor;
2. execute `src/db/schema.sql`;
3. crie as policies;
4. teste CRUD com usuário autenticado.

Para evolução em equipe, mova o schema para migrations do Supabase CLI:

```bash
supabase migration new initial_schema
# copie o conteúdo de src/db/schema.sql para o arquivo recém-criado
# acrescente as policies revisadas para o ambiente
supabase db reset
supabase link
supabase db push
```

Revise o arquivo gerado e valide `supabase db reset` localmente antes de `db push`. Depois de adotar migrations, não altere produção manualmente pelo Table Editor; registre cada mudança em migration.

## Backup e recuperação

- Use os recursos de backup do plano Supabase contratado.
- Antes de migrations destrutivas, gere e teste um backup.
- Teste restauração em ambiente separado.
- Nunca use produção para dados de desenvolvimento.
