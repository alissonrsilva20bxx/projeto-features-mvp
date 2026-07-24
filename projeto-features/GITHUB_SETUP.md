# 🚀 GitHub Setup - Projeto Features MVP

## Step 1: Criar Repositório no GitHub

1. Vá em https://github.com/new
2. Nome: `projeto-features-mvp`
3. Descrição: `MVP Features - Backend + Tests + UI (5 features)`
4. Tipo: **Public** (pra GPT acessar)
5. Click "Create repository"

Copie a URL do repo. Algo como:
```
https://github.com/seu-usuario/projeto-features-mvp.git
```

---

## Step 2: Configurar Git Local

```bash
cd /tmp/projeto-features

# Adicionar remote
git remote add origin https://github.com/seu-usuario/projeto-features-mvp.git

# Renomear branch (se necessário)
git branch -M main

# Push inicial
git push -u origin main
```

---

## Step 3: Verificar no GitHub

Acesse https://github.com/seu-usuario/projeto-features-mvp

Você deve ver:
- ✅ 2 commits
- ✅ src/ folder com backend
- ✅ PROMPTS.md
- ✅ ROADMAP.md
- ✅ README.md
- ✅ Tudo documentado

---

## Step 4: Configurar Branches Para GPT

### Branch `develop` - Pra GPT Trabalhar

```bash
git checkout -b develop
git push -u origin develop
```

**GPT vai:**
1. Clonar o repo
2. Checkout branch `develop`
3. Criar branches por fase (feat/phase-3, feat/phase-4)
4. Push com pull requests

### Branch `main` - Produção

Apenas código testado e pronto.

---

## Step 5: Instruções Pra GPT No README

```markdown
# Como GPT Deve Continuar

1. Clone o repo:
   git clone https://github.com/seu-usuario/projeto-features-mvp.git
   cd projeto-features-mvp

2. Checkout develop:
   git checkout develop

3. Criar branch por fase:
   git checkout -b feat/phase-3-components

4. Usar prompts em PROMPTS.md:
   - PHASE_3_COMPONENTS
   - PHASE_4_PAGES
   - etc

5. Commit:
   git add .
   git commit -m "feat(phase3): all react components"
   git push origin feat/phase-3-components

6. Criar PR pro develop
7. Merge quando aprovado
```

---

## Step 6: Configurar Para Multi-Robô

### Robô 1 (Claude - Já Feito)
- Branches: `feat/backend`, `feat/tests`
- Status: ✅ COMPLETO

### Robô 2 (GPT - A Configurar)
- Branches: `feat/phase-3`, `feat/phase-4`
- Prompts: Em `PROMPTS.md`
- Status: ⏳ PRONTO

### Setup GitHub Collaborators

1. Vá em Settings → Collaborators
2. (Opcional) Adicione emails dos robôs
3. Configure permissions (não necessário, públicos conseguem PR)

---

## Step 7: Documentação Pra Cada Fase

Crie um arquivo de instrução pra cada fase:

**PHASE_3.md:**
```markdown
# Phase 3: React Components

## Input
- Backend: ✅ Pronto
- Hooks: ✅ Pronto
- Types: ✅ Pronto

## Tarefa
Criar 14 componentes React

## Prompt
Use PROMPTS.md → PHASE_3_COMPONENTS

## Output
/src/components/ com 14 arquivos

## Commit Message
feat(ui): all react components implementation
```

---

## Step 8: GitHub Actions (Opcional)

Crie `.github/workflows/test.yml` pra rodar testes automaticamente:

```yaml
name: Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
      - run: npm ci
      - run: npm test
```

Push isso e testes rodam automaticamente!

---

## Step 9: Issues Pra Rastrear Progresso

Crie issues no GitHub:

```
[ ] Phase 3: React Components (14 componentes)
[ ] Phase 4: Next.js Pages (6 páginas)
[ ] Phase 5: Database Integration
[ ] Phase 6: Deploy em Vercel
```

---

## 📋 Checklist Final

- [ ] Repo criado no GitHub
- [ ] Remote configurado localmente
- [ ] `main` branch pronto
- [ ] `develop` branch criado
- [ ] PROMPTS.md no repo
- [ ] ROADMAP.md no repo
- [ ] README.md atualizado
- [ ] GitHub Actions configurado (opcional)
- [ ] Issues criadas (opcional)
- [ ] Pronto pra GPT começar

---

## 🤖 Fluxo Multi-Robô

```
GitHub (Main)
    ↑
    ├─ Claude (Robô 1)
    │  └─ feat/backend, feat/tests ✅
    │
    └─ GPT (Robô 2)
       └─ feat/phase-3, feat/phase-4 ⏳
```

Cada robô em seu branch, PRs pro `develop`, depois merge pra `main`.

---

## 🚀 Próximo Passo

1. Suba tudo pra GitHub
2. Teste acesso ao repo (clone em outra pasta)
3. Copie URL do repo
4. Passe pro GPT com PROMPTS.md
5. GPT começa Phase 3 automaticamente

