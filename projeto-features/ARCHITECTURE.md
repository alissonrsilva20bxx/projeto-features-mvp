# Architecture

## Visão geral

O projeto segue uma arquitetura funcional em camadas:

```mermaid
flowchart TB
  U["Usuário"]
  P["Pages / App Router"]
  C["Componentes React"]
  H["Hooks React"]
  S["Services TypeScript"]
  SB["Supabase JS Client"]
  A["Supabase Auth"]
  API["PostgREST / Realtime"]
  DB[("PostgreSQL + RLS")]

  U --> P
  P --> C
  C --> H
  H --> S
  S --> SB
  SB --> A
  SB --> API
  API --> DB
  A --> DB
```

No snapshot atual, services, hooks, tipos, utils, schema e testes estão presentes. Pages/App Router e algumas integrações de UI podem estar sendo desenvolvidas em paralelo.

## Camadas

### Types

`src/types/index.ts` define contratos compartilhados:

- entidades do banco;
- requests;
- enums por union types;
- `ApiResponse<T>`;
- modelos derivados, como `Conversation` e `WishStats`.

### Utils

`src/utils/calculations.ts` contém funções puras:

- progresso e estatísticas de metas;
- moeda e datas;
- usernames anônimos;
- validação e formatação;
- helpers de arrays e médias.

Funções puras são testadas sem React ou Supabase.

### Services

```mermaid
flowchart LR
  LL["liveLinkService"] --> UL[("user_links")]
  WL["wishlistService"] --> UW[("user_wishes")]
  CO["communityService"] --> FR[("friendships")]
  CO --> CP[("community_posts")]
  CH["chatService"] --> PM[("private_messages")]
  SC["Shared Clients: pendente"] -.-> CL[("shared_clients")]
```

Services encapsulam queries e convertem resultados em `ApiResponse<T>`. Eles não devem conter estado visual.

### Hooks

Hooks combinam services com ciclo de vida e estado React:

| Hook | Estado principal | Dependência |
|---|---|---|
| `useLiveLinks` | links, loading, error | `liveLinkService` |
| `useWishlist` | wishes, stats, loading, error | `wishlistService` |
| `useCommunity` | friends, requests, posts | `communityService` |
| `useChat` | messages, conversations, unread | `chatService` |

### Components e Pages

Componentes exibem estado, formulários, loading e erros. Pages devem:

- obter a sessão/usuário;
- compor componentes;
- controlar navegação e modais;
- não repetir queries Supabase diretamente.

## Fluxos

### Leitura

```mermaid
sequenceDiagram
  actor User as Usuário
  participant UI as Componente
  participant Hook as Hook
  participant Service as Service
  participant Supabase
  participant DB as PostgreSQL/RLS

  User->>UI: abre feature
  UI->>Hook: monta com userId
  Hook->>Service: get...
  Service->>Supabase: select
  Supabase->>DB: query + JWT
  DB-->>Supabase: linhas permitidas pela RLS
  Supabase-->>Service: data/error
  Service-->>Hook: ApiResponse
  Hook-->>UI: state
  UI-->>User: conteúdo/loading/erro
```

### Escrita

```mermaid
sequenceDiagram
  actor User as Usuário
  participant UI as Formulário
  participant Hook
  participant Service
  participant DB as Supabase/PostgreSQL

  User->>UI: envia dados
  UI->>Hook: ação tipada
  Hook->>Service: comando
  Service->>DB: insert/update/delete
  DB-->>Service: resultado autorizado por RLS
  Service-->>Hook: ApiResponse
  Hook-->>UI: atualiza estado ou erro
```

## Autenticação e autorização

- Supabase Auth autentica o usuário e emite JWT.
- O client envia o token automaticamente.
- PostgreSQL RLS decide quais linhas a sessão pode acessar.
- `auth.uid()` deve ser comparado ao proprietário/remetente/destinatário.

RLS está habilitado no schema, mas policies precisam ser adicionadas. Sem policies, o acesso do client é negado.

Operações administrativas — especialmente busca de usuários por email — pertencem a uma camada servidor:

```mermaid
flowchart LR
  B["Browser"] --> RH["Server Action / Route Handler"]
  RH --> ADM["Supabase Admin API"]
  RH -. "service role somente no servidor" .-> ADM
```

## Decisões e limites

### Funcional-first

Services e utils foram implementados antes da UI, permitindo testes isolados e reuso.

### Sem API HTTP própria

O browser chama Supabase por meio dos services. Se regras privilegiadas forem necessárias, adicione uma fronteira server-side; não coloque service role no client.

### Real-time

Embora Supabase suporte Realtime, `useChat` ainda funciona por consulta. Uma implementação futura deve:

- assinar inserts/updates autorizados;
- deduplicar mensagens;
- remover canais no cleanup;
- tratar reconexão.

### Consistência

Likes usam read-modify-write e podem sofrer corrida. Migre incrementos para RPC atômica.

### Shared Clients

Schema e tipos existem; service e hook ainda são um módulo pendente.

## Estrutura alvo

As pastas `components/` e `app/` representam a estrutura alvo após a integração das fases de UI; elas não existem no snapshot base desta documentação.

```text
src/
├── components/  # apresentação e interação
├── hooks/       # estado React e ciclo de vida
├── services/    # operações de negócio e Supabase
├── types/       # contratos TypeScript
├── utils/       # funções puras
├── lib/         # configuração Supabase
├── db/          # schema SQL
├── app/         # rotas Next.js, quando integrada
└── __tests__/   # utils, services e hooks
```

## Testes

- utils: cálculos, validações e formatação;
- services: contratos de CRUD com Supabase mockado;
- hooks: estado e ações com services mockados;
- componentes/pages: devem usar React Testing Library quando integrados;
- produção: exige smoke tests com RLS e dois usuários.

## Deploy

```mermaid
flowchart LR
  GH["GitHub"] --> V["Vercel Build"]
  V --> APP["Next.js Production (após integração da UI)"]
  APP --> SA["Supabase Auth/API"]
  SA --> PG[("PostgreSQL + RLS")]
```

Veja `DEPLOYMENT.md` para gates, ambientes e rollback.
