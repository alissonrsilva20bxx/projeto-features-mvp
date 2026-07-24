# 🤖 Prompts Pra GPT - Projeto Features MVP

Use estes prompts com ChatGPT, Claude, ou qualquer outra IA pra continuar o desenvolvimento automático.

---

## PROMPT: PHASE_3_COMPONENTS

```
Você é um desenvolvedor React senior. Crie 14 componentes React completos baseado em um projeto TypeScript existente.

CONTEXTO:
- Projeto: MVP Features (Live Link, Wishlist, Community, Chat, Shared Clients)
- Stack: Next.js 14, React 18, TypeScript, Tailwind CSS
- Hooks já existem: useLiveLinks, useWishlist, useCommunity, useChat
- Types já existem em src/types/index.ts

TAREFA: Crie todos estes componentes:

1. LiveLinks (2 componentes)
   - LinkList.tsx: Mostra lista de links do usuário (OnlyFans, Telegram, etc)
   - AddLinkModal.tsx: Modal pra adicionar novo link

2. Wishlist (3 componentes)
   - WishList.tsx: Listar todas as metas + dashboard de stats
   - WishCard.tsx: Card individual com progress bar (0-100%)
   - AddWishModal.tsx: Modal pra criar nova meta

3. Community (4 componentes)
   - FriendsList.tsx: Listar amigas + sistema de solicitações
   - PostFeed.tsx: Feed de posts públicos/anônimos
   - AddFriendModal.tsx: Adicionar amiga por email
   - CreatePostModal.tsx: Criar post com categorias

4. Chat (2 componentes)
   - ConversationList.tsx: Listar conversas com unread count
   - ChatWindow.tsx: Janela de chat com input de mensagens

5. SharedClients (3 componentes)
   - ClientList.tsx: Listar clientes com filtros (🔴 🟡 🟢)
   - ClientCard.tsx: Card individual do cliente
   - AddClientModal.tsx: Adicionar novo cliente

REQUISITOS:
- Use Tailwind CSS pra styling (dark mode support)
- Integre com hooks existentes (useLiveLinks, useWishlist, etc)
- Use tipos do src/types/index.ts
- Estado gerenciado pelos hooks (não useState local)
- Loading states com spinners
- Error handling com mensagens legíveis
- Responsive design (mobile-first)
- Componentes modulares e reutilizáveis
- Emojis onde apropriado

ESTRUTURA:
Cada componente em pasta separada com:
- Component.tsx
- index.ts (export)

OUTPUT:
Gere um arquivo com todos os 14 componentes prontos pra copiar-colar.

NÃO precisa de:
- Configuração de projeto
- package.json modificações
- Database queries (use hooks)
```

---

## PROMPT: PHASE_4_PAGES

```
Você é um desenvolvedor Next.js 14 expert. Crie páginas e layout pra o MVP Features.

CONTEXTO:
- Projeto Next.js 14 com App Directory
- 14 componentes React já prontos (Phase 3)
- 4 hooks customizados prontos
- Tailwind CSS

TAREFA: Crie a estrutura de páginas:

1. Layout Root (src/app/)
   - layout.tsx: Com navbar principal
   - globals.css: Tailwind config global
   - page.tsx: Home dashboard

2. Páginas (src/app/)
   - /links/page.tsx
   - /wishlist/page.tsx
   - /community/page.tsx
   - /chat/page.tsx
   - /clients/page.tsx

REQUISITOS:
- Use componentes criados em Phase 3
- Navbar com navegação entre páginas
- Responsive layout
- Dark mode ready
- Carregamento de dados via hooks
- Loading states

ESTRUTURA ESPERADA:
src/app/
├── layout.tsx
├── globals.css
├── page.tsx
├── links/page.tsx
├── wishlist/page.tsx
├── community/page.tsx
├── chat/page.tsx
└── clients/page.tsx

OUTPUT:
Código completo pronto pra copiar-colar.
```

---

## PROMPT: PHASE_5_INTEGRATION

```
Você é um desarrollador full-stack. Integre o MVP Features em um projeto Next.js existente.

CONTEXTO:
- Projeto atual (seu projeto)
- Novo projeto: MVP Features com 14 componentes + 5 páginas
- Database: Supabase PostgreSQL

TAREFA:
1. Mescle a estrutura do MVP no projeto atual
2. Integre as rotas
3. Configure Supabase
4. Execute testes

PASSOS:
1. Crie tabelas no Supabase (schema.sql)
2. Configure .env com credenciais
3. Importe componentes
4. Teste cada página
5. Configure deploy (Vercel)

DOCUMENTAÇÃO: Ver SETUP.md
```

---

## PROMPT: COMPONENT_TEMPLATE

Use este template pra criar componentes individuais:

```typescript
'use client';

import { useState } from 'react';
import { useHook } from '@/hooks';  // Troque pelo hook correto
import { Type } from '@/types';      // Troque pelo tipo correto

interface ComponentProps {
  // Defina props aqui
}

export function ComponentName({ ...props }: ComponentProps) {
  const { data, loading, error } = useHook();
  const [modalOpen, setModalOpen] = useState(false);

  if (error) return <div className="text-red-500">Erro: {error.message}</div>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Título</h2>
      
      {loading && <div>Carregando...</div>}
      
      {/* Conteúdo aqui */}
    </div>
  );
}
```

---

## PROMPT: TEST_GENERATION

```
Gere testes unitários completos pra os componentes.

Use Jest + React Testing Library.

REQUISITOS:
- Teste render inicial
- Teste funções principais
- Teste loading/error states
- Teste interações do usuário

ESTRUTURA:
src/__tests__/components/
├── LiveLinks/
│   ├── LinkList.test.tsx
│   └── AddLinkModal.test.tsx
└── ... (outros componentes)
```

---

## 🎯 Ordem de Execução

1. **PHASE_3_COMPONENTS** → Cria todos os componentes
2. **PHASE_4_PAGES** → Cria páginas e layout
3. **PHASE_5_INTEGRATION** → Integra no projeto
4. **TEST_GENERATION** → Cria testes

---

## 💡 Dicas

- Um prompt por vez
- Copie o output completo
- Cole em `src/components/` ou `src/app/`
- Commit após cada fase
- Rode `npm test` pra validar

---

## 📊 Estimativa

| Prompt | Tempo | LOC |
|--------|-------|-----|
| PHASE_3_COMPONENTS | 2-3h | ~1,500 |
| PHASE_4_PAGES | 1h | ~300 |
| PHASE_5_INTEGRATION | 1h | Config |
| TEST_GENERATION | 1-2h | ~500 |
| **TOTAL** | **5-7h** | **~2,300** |

