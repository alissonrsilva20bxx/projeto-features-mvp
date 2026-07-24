# API Docs

## Visão geral

Este projeto não possui rotas HTTP próprias (`/api/*`) nesta versão. A API pública da aplicação é formada por:

- services TypeScript em `src/services/`;
- hooks React em `src/hooks/`;
- cliente Supabase em `src/lib/supabase.ts`;
- REST API gerada automaticamente pelo Supabase para as tabelas do schema `public`.

Os services retornam `Promise<ApiResponse<T>>`:

```ts
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
}
```

Falhas são convertidas em `{ success: false, error }`; portanto, normalmente não geram exceção para o chamador.

## Autenticação

O cliente usa `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_ANON_KEY`. As operações feitas no navegador assumem a sessão Supabase atual e são autorizadas por Row Level Security (RLS).

```ts
import { getSession, signOut, supabase } from './src/lib/supabase';
```

| Função | Retorno | Descrição |
|---|---|---|
| `getSession()` | `Promise<Session \| null>` | Lê a sessão local atual. |
| `signOut()` | `Promise<void>` | Encerra a sessão Supabase. |

> Nunca exponha `SUPABASE_SERVICE_ROLE_KEY` no navegador ou em variável com prefixo `NEXT_PUBLIC_`.

## Live Links

Importação:

```ts
import { liveLinkService } from './src/services';
```

Plataformas válidas: `onlyfans`, `telegram`, `whatsapp`, `instagram`, `twitch`, `youtube`, `tiktok`.

| Método | Parâmetros | Retorno | Operação Supabase |
|---|---|---|---|
| `addLiveLink` | `userId, platform, url` | `ApiResponse<LiveLink>` | `INSERT user_links` |
| `getLiveLinks` | `userId` | `ApiResponse<LiveLink[]>` | `SELECT`, filtro por `user_id`, mais recentes primeiro |
| `getLiveLink` | `id` | `ApiResponse<LiveLink>` | `SELECT` por `id` |
| `updateLiveLink` | `id, url` | `ApiResponse<LiveLink>` | `UPDATE url` |
| `deleteLiveLink` | `id` | `ApiResponse<void>` | `DELETE` por `id` |
| `deleteUserLinks` | `userId` | `ApiResponse<void>` | `DELETE` por `user_id` |

`addLiveLink` e `updateLiveLink` validam a URL com `new URL()`.

Exemplo:

```ts
const result = await liveLinkService.addLiveLink(
  user.id,
  'instagram',
  'https://instagram.com/exemplo',
);

if (!result.success) {
  console.error(result.error);
}
```

Hook:

```ts
const {
  links,
  addLink,
  deleteLink,
  updateLink,
  loading,
  error,
  refetch,
} = useLiveLinks(userId);
```

## Wishlist

Importação:

```ts
import { wishlistService } from './src/services';
```

| Método | Parâmetros | Retorno | Operação |
|---|---|---|---|
| `addWish` | `userId, AddWishRequest` | `ApiResponse<Wish>` | Cria meta com valor atual e progresso zero |
| `getWishes` | `userId` | `ApiResponse<Wish[]>` | Lista metas do usuário |
| `getWish` | `id` | `ApiResponse<Wish>` | Busca uma meta |
| `updateWishProgress` | `id, newAmount` | `ApiResponse<Wish>` | Recalcula e salva progresso |
| `updateWish` | `id, Partial<Wish>` | `ApiResponse<Wish>` | Atualização parcial |
| `deleteWish` | `id` | `ApiResponse<void>` | Exclui meta |
| `getWishStats` | `wishes` | `Promise<WishStats>` | Calcula totais em memória |
| `getRemainingAmount` | `wish` | `number` | Calcula valor restante |
| `estimateJobsNeeded` | `wish, avgJobValue` | `number` | Estima quantidade de trabalhos |

Exemplo:

```ts
const result = await wishlistService.addWish(user.id, {
  name: 'Notebook',
  target_amount: 7500,
  deadline: new Date('2026-12-01'),
  icon: '💻',
});
```

Hook:

```ts
const {
  wishes,
  stats,
  addWish,
  updateProgress,
  deleteWish,
  getProgress,
  loading,
  error,
} = useWishlist(userId);
```

## Community

Importação:

```ts
import { communityService } from './src/services';
```

Categorias válidas: `seguranca`, `dicas`, `precos`, `duvidas`, `geral`.

### Amizades

| Método | Parâmetros | Retorno | Operação |
|---|---|---|---|
| `addFriend` | `fromUserId, toUserEmail` | `ApiResponse<Friend>` | Localiza usuária e cria solicitação |
| `acceptFriendship` | `friendshipId` | `ApiResponse<void>` | Define status `accepted` |
| `rejectFriendship` | `friendshipId` | `ApiResponse<void>` | Exclui solicitação |
| `getFriends` | `userId` | `ApiResponse<Friend[]>` | Lista amizades aceitas iniciadas pelo usuário |
| `getPendingRequests` | `userId` | `ApiResponse<Friend[]>` | Lista solicitações recebidas |

> Limitação atual: `addFriend` chama `supabase.auth.admin.listUsers()` no client criado com anon key. A API Admin exige service role e ambiente servidor. Antes de produção, substitua essa busca por uma Server Action/Route Handler ou RPC `security definer` que não revele a lista de usuários.

### Publicações

| Método | Parâmetros | Retorno | Operação |
|---|---|---|---|
| `createPost` | `userId, content, isAnonymous?, category?` | `ApiResponse<CommunityPost>` | Cria publicação |
| `getPosts` | `limit = 50` | `ApiResponse<CommunityPost[]>` | Lista feed mais recente |
| `getPost` | `id` | `ApiResponse<CommunityPost>` | Busca publicação |
| `deletePost` | `id` | `ApiResponse<void>` | Exclui publicação |
| `likePost` | `postId` | `ApiResponse<void>` | Incrementa `likes_count` |
| `unlikePost` | `postId` | `ApiResponse<void>` | Decrementa sem ficar negativo |

`likePost`/`unlikePost` usam leitura seguida de atualização e não são atômicos. Em alto volume, prefira uma função PostgreSQL transacional.

Hook:

```ts
const {
  friends,
  pendingRequests,
  posts,
  addFriend,
  acceptFriendship,
  rejectFriendship,
  createPost,
  getPosts,
  likePost,
  loading,
  error,
} = useCommunity(userId);
```

## Chat privado

Importação:

```ts
import { chatService } from './src/services';
```

| Método | Parâmetros | Retorno | Operação |
|---|---|---|---|
| `sendMessage` | `fromUserId, toUserId, content` | `ApiResponse<PrivateMessage>` | Cria mensagem |
| `getMessages` | `userId1, userId2, limit = 50` | `ApiResponse<PrivateMessage[]>` | Histórico cronológico |
| `getConversations` | `userId` | `ApiResponse<Conversation[]>` | Agrupa mensagens por contato |
| `markAsRead` | `messageId` | `ApiResponse<void>` | Preenche `read_at` |
| `getUnreadCount` | `userId` | `ApiResponse<number>` | Conta mensagens recebidas não lidas |
| `deleteMessage` | `messageId` | `ApiResponse<void>` | Exclui mensagem |
| `searchMessages` | `userId, otherUserId, query` | `ApiResponse<PrivateMessage[]>` | Busca textual na conversa |

Hook:

```ts
const {
  messages,
  conversations,
  sendMessage,
  markAsRead,
  loading,
  error,
  unreadCount,
} = useChat(userId, otherUserId);
```

O código atual consulta o histórico ao montar o hook; ele ainda não cria subscription de Supabase Realtime.

## Shared Clients

A tabela e os tipos existem, mas esta versão ainda não possui `sharedClientService` nem hook. Até a implementação desse módulo, use o client Supabase apenas em uma camada de service dedicada e aplique as policies descritas em `DATABASE.md`.

Categorias válidas: `evitar`, `avaliar`, `top_payer`.

## Códigos e erros

Como não há camada HTTP própria, não existem códigos de status definidos pela aplicação. Erros do Supabase são serializados em `ApiResponse.error`.

Tratamento recomendado:

```ts
const result = await chatService.sendMessage(from, to, content);

if (!result.success) {
  // Exiba uma mensagem segura ao usuário e registre detalhes no servidor.
  throw new Error(result.error ?? 'Não foi possível enviar a mensagem');
}
```

## Segurança da API

- Valide `userId` pela sessão; não confie em IDs recebidos do formulário.
- Crie policies RLS antes de disponibilizar o app.
- Nunca chame APIs Admin do Supabase no client.
- Nunca envie a service role key ao browser.
- Para posts e mensagens, adicione limites de tamanho no banco e no formulário.
- Para likes concorrentes, use RPC transacional.
