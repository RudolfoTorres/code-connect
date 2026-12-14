# AGENTS.md

Instruções e contexto técnico para agentes de código trabalhando no monorepo **code-connect**.

> Ao trabalhar especificamente no backend (`apps/api`), consulte também [`apps/api/AGENTS.md`](apps/api/AGENTS.md) para diretrizes detalhadas de NestJS 12 e NestJS Observe.

## Visão Geral do Projeto

Monorepo gerenciado com **pnpm workspaces** (`pnpm@12.29.0`, definido em `pnpm-workspace.yaml`), composto por duas aplicações em `apps/`:

| Workspace | Caminho | Stack Principal |
| --- | --- | --- |
| `api` | `apps/api` | NestJS 12, Express, TypeScript 6 (ESM), Vitest 4, Supertest, Oxlint (type-aware), Prettier, `@nestjs/observe` |
| `web` | `apps/web` | React 19, Vite 8 (`@vitejs/plugin-react` / Oxc), Tailwind CSS 4, TypeScript 7 (ESM), Vitest 4, React Testing Library, Oxlint |

## Estrutura de Diretórios

```text
code-connect/
├── package.json              # Scripts raiz do monorepo
├── pnpm-workspace.yaml       # Workspaces: apps/*
├── pnpm-lock.yaml            # Lockfile único do monorepo
├── apps/
│   ├── api/                  # Backend NestJS
│   │   ├── AGENTS.md         # Guia específico do NestJS 12 e Observe
│   │   ├── src/
│   │   │   ├── main.ts       # Bootstrap HTTP (PORT ?? 3000) + ObserveInstrument
│   │   │   ├── app.module.ts # Módulo raiz + ObserveModule.forRoot(...)
│   │   │   ├── *.ts          # Controllers, services e módulos
│   │   │   └── *.spec.ts     # Testes unitários colocalizados
│   │   ├── test/
│   │   │   └── *.e2e-spec.ts # Testes E2E (Supertest)
│   │   ├── vitest.config.ts
│   │   ├── vitest.config.e2e.ts
│   │   ├── tsconfig.json
│   │   ├── tsconfig.build.json
│   │   ├── nest-cli.json
│   │   ├── .oxlintrc.json
│   │   └── .prettierrc
│   └── web/                  # Frontend React + Vite
│       ├── index.html
│       ├── public/           # Assets estáticos servidos na raiz
│       ├── src/
│       │   ├── main.tsx      # Entrypoint React (StrictMode + createRoot)
│       │   ├── App.tsx
│       │   ├── App.test.tsx
│       │   ├── index.css
│       │   ├── components/   # Átomos, moléculas, organismos e templates
│       │   ├── pages/        # Páginas da aplicação
│       │   └── test/         # Setup de testes (Testing Library / jsdom)
│       ├── vite.config.ts
│       ├── vitest.config.ts
│       ├── tsconfig.json     # References: tsconfig.app.json e tsconfig.node.json
│       └── .oxlintrc.json
```

## Comandos de Desenvolvimento, Build, Lint e Testes

Sempre utilize **`pnpm`** (não use `npm` ou `yarn`) a partir da raiz do repositório.

### Dependências

```bash
pnpm install                          # Instala dependências do monorepo
pnpm --filter api add <pacote>        # Adiciona dependência na API
pnpm --filter web add <pacote>        # Adiciona dependência no Web
```

### Desenvolvimento

```bash
pnpm dev:api                          # NestJS em watch mode (http://localhost:3000)
pnpm dev:web                          # Vite dev server com HMR
pnpm --filter api start:debug         # API em modo debug + watch
```

### Build e Execução

```bash
pnpm build                            # Build de todos os workspaces (pnpm -r build)
pnpm build:api                        # nest build -> apps/api/dist
pnpm build:web                        # tsc -b && vite build -> apps/web/dist
pnpm preview:web                      # Preview local do build do frontend
pnpm start:api                        # Inicia API via nest start
pnpm start:api:prod                   # Executa apps/api/dist/main com Node
```

### Lint e Formatação

```bash
pnpm lint                             # Executa Oxlint em todos os workspaces
pnpm lint:api                         # oxlint --type-aware src/ test/
pnpm lint:web                         # oxlint em apps/web
pnpm format:api                       # Prettier em apps/api (src/ e test/)
```

### Testes

```bash
pnpm test:web                         # Testes unitários do frontend (vitest run, **/*.test.{ts,tsx})
pnpm --filter web test:watch          # Vitest em modo watch no frontend
pnpm test:api                         # Testes unitários da API (vitest run, **/*.spec.ts)
pnpm test:api:e2e                     # Testes E2E da API (vitest.config.e2e.ts, **/*.e2e-spec.ts)
pnpm --filter api test:watch          # Vitest em modo watch
pnpm --filter api test:cov            # Cobertura com @vitest/coverage-v8
```

## Convenções de Código

### Gerais (Monorepo)

- **ESM nativo:** Ambos os apps declaram `"type": "module"`.
- **Segredos e `.env`:** `.env`, `.env.local` e `.env.*.local` são ignorados pelo Git. Nunca commite credenciais ou chaves.
- **Linter padrão:** O projeto utiliza **Oxlint** (não ESLint). Sempre corrija erros e warnings antes de finalizar uma tarefa.

### Backend (`apps/api`)

- **Imports ESM (`moduleResolution: "nodenext"`):** Imports relativos **devem** terminar com `.js`, mesmo referenciando arquivos `.ts` (ex.: `import { AppService } from './app.service.js';`). Não utilize `__dirname`; use `import.meta.dirname`.
- **TypeScript:** `strict: true`, `isolatedModules: true`, `emitDecoratorMetadata: true`, `experimentalDecorators: true`, `strictPropertyInitialization: false`, target `ES2023`.
- **Lint (`apps/api/.oxlintrc.json`):** Oxlint com análise de tipos (`--type-aware`). `typescript/no-floating-promises` é `error` (sempre faça `await`, retorne ou trate Promises). `typescript/no-explicit-any` está desativado.
- **Formatação (`apps/api/.prettierrc` e `.gitattributes`):** Aspas simples (`singleQuote: true`), vírgula final (`trailingComma: "all"`), ponto e vírgula padrão do Prettier e quebra de linha LF.
- **Arquitetura NestJS 12:**
  - Verifique pacotes oficiais `@nestjs/*` antes de adicionar bibliotecas externas (ver lista em `apps/api/AGENTS.md`).
  - Validação suporta bibliotecas Standard Schema (Zod, Valibot, ArkType) via `StandardSchemaValidationPipe` ou `class-validator` via `ValidationPipe`.
  - Consulte `https://docs.nestjs.com/llms.txt` quando precisar confirmar APIs do NestJS 12.
- **Arquitetura REST (Aderência estrita):**
  - **URIs baseadas em recursos:** Use substantivos no **plural** e em `kebab-case` (ex.: `/users`, `/posts/:id/comments`). Nunca coloque verbos nas rotas — a ação deve ser expressa pelo método HTTP.
  - **Semântica e idempotência dos métodos HTTP:**
    - `GET`: leitura segura e idempotente, sem efeitos colaterais.
    - `POST`: criação de recurso; retornar `201 Created` (e preferencialmente o header `Location` apontando para o recurso criado).
    - `PUT`: substituição completa e idempotente do recurso.
    - `PATCH`: atualização parcial do recurso.
    - `DELETE`: remoção idempotente; retornar `204 No Content` (ou `200 OK` caso devolva representação).
  - **Status codes HTTP precisos:** Utilize códigos adequados para cada cenário (`200`, `201`, `204`, `400`, `401`, `403`, `404`, `409`, `422`, `429`, `500`). Nunca retorne `200 OK` encapsulando erros de negócio ou validação.
  - **Statelessness e interface uniforme:** Não mantenha estado de sessão em memória do servidor; toda requisição deve carregar seu contexto (ex.: autenticação via header `Authorization`). Utilize `Content-Type: application/json`, respostas consistentes e erros HTTP padronizados (exceções nativas do NestJS / formato uniforme de erro).
  - **Coleções (paginação, filtro e ordenação):** Sempre via query parameters (ex.: `?page=1&limit=20&sort=-createdAt`), evitando retornar coleções potencialmente ilimitadas.
  - **Contrato e versionamento:** Valide todos os inputs (body, params, query) via DTOs/schemas e não exponha diretamente entidades internas de persistência. Utilize versionamento de API (`app.enableVersioning()`) para evoluções com breaking changes e headers de cache (`Cache-Control`, `ETag`) em endpoints `GET` quando aplicável.
- **Testes:**
  - Executados com **Vitest** (`globals: true` — `describe`, `it`, `expect`, `vi` disponíveis globalmente). Use `vi.fn()` / `vi.spyOn()`, nunca `jest.fn()`.
  - Testes unitários ficam ao lado do arquivo testado (`*.spec.ts`); testes E2E ficam em `apps/api/test/*.e2e-spec.ts`.
  - Cubra o comportamento alterado com testes focados em vez de suítes E2E genéricas, salvo quando solicitado.
- **Observabilidade (`@nestjs/observe`):**
  - Configurado em `apps/api/src/app.module.ts` via `OBSERVE_APP_KEY` e `OBSERVE_APP_SECRET`.
  - Nunca escreva essas chaves manualmente; o vínculo é feito via `npx @nestjs/observe link`.

### Frontend (`apps/web`)

- **Arquitetura de Componentes (Atomic Design):**
  - Organize os componentes seguindo as camadas do **Atomic Design**:
    - `src/components/atoms/` — elementos básicos indivisíveis (ex.: `Button`, `Input`, `Badge`, `Icon`), sem dependência de outros componentes de UI.
    - `src/components/molecules/` — composições simples de átomos com responsabilidade única (ex.: `SearchField`, `FormField`).
    - `src/components/organisms/` — seções complexas que combinam moléculas e átomos (ex.: `Header`, `PostCard`, `CommentList`).
    - `src/components/templates/` — estruturas de layout que definem a disposição da página sem acoplamento a dados reais.
    - `src/pages/` — páginas completas que conectam dados, estado e rotas aos templates.
  - Respeite a direção das dependências: átomos não importam moléculas/organismos; moléculas não importam organismos/templates.
- **Estilização (Tailwind CSS):**
  - Utilize **Tailwind CSS** (utility-first) como padrão de estilização para todos os componentes.
  - Evite criar arquivos `.css` avulsos por componente; concentre customizações de tema/tokens na configuração global do Tailwind.
  - Tailwind CSS v4 está configurado via `@tailwindcss/vite`, com tokens de tema definidos em `apps/web/src/index.css`.
- **Testes de Componentes (Obrigatório):**
  - **Todo componente criado ou alterado deve possuir um teste colocalizado** (`*.test.tsx` ou `*.spec.tsx`) cobrindo seu **uso essencial** (renderização principal, props/estados críticos e interações essenciais do usuário).
  - Priorize testar o comportamento observável e acessível (queries por role/label/texto) em vez de detalhes internos de implementação ou classes CSS.
- **TypeScript (`tsconfig.app.json` e `tsconfig.node.json`):**
  - `verbatimModuleSyntax: true`: use obrigatoriamente `import type { ... }` para importar apenas tipos.
  - `erasableSyntaxOnly: true`: evite sintaxe TS com emissão em runtime (`enum`, `namespace` com código, parameter properties em construtores). Prefira unions literais ou objetos `as const`.
  - `noUnusedLocals: true`, `noUnusedParameters: true`, `noFallthroughCasesInSwitch: true`.
  - `moduleResolution: "bundler"` com `allowImportingTsExtensions: true` e `jsx: "react-jsx"`.
- **Lint (`apps/web/.oxlintrc.json`):** Plugins `react`, `typescript` e `oxc` habilitados, com `react/rules-of-hooks: "error"` e `react/only-export-components: "warn"` (`allowConstantExport: true`).
- **Estilo atual:** Aspas simples, sem ponto e vírgula, componentes funcionais React. (Sem Prettier configurado em `apps/web` no momento; mantenha consistência com os arquivos existentes.)

## Convenções de Git (Conventional Commits)

Todos os commits do repositório (`api`, `web` e raiz) devem seguir a especificação [**Conventional Commits**](https://www.conventionalcommits.org/):

```text
<type>(<scope>): <descrição curta no imperativo>
```

- **Tipos permitidos:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Escopos recomendados:** `api`, `web`, `repo`, `deps` (ou o nome do módulo/domínio afetado quando relevante). O escopo é opcional para alterações gerais.
- **Breaking changes:** Indique com `!` após o tipo/escopo (ex.: `feat(api)!: change auth response format`) e descreva o impacto no rodapé `BREAKING CHANGE: ...`.
- **Boas práticas:**
  - Escreva o assunto no modo imperativo, em letras minúsculas, sem ponto final e com até 72 caracteres.
  - Mantenha cada commit atômico e focado em uma única mudança lógica.
- **Exemplos:**
  - `feat(web): add button atom with unit tests`
  - `feat(api): add pagination to posts endpoint`
  - `fix(api): return 404 when user is not found`
  - `docs(repo): document REST and Atomic Design conventions`

## Checklist de Verificação

Antes de concluir alterações, execute os comandos relevantes a partir da raiz:

1. `pnpm lint` — validar lint em `api` e `web`
2. `pnpm build` — validar checagem de tipos (`tsc -b` / `nest build`) e bundle de produção
3. `pnpm test:api` — validar testes unitários da API (e `pnpm test:api:e2e` se houver mudança em rotas, módulos ou configuração HTTP)
4. `pnpm test:web` — garantir que todo componente novo ou modificado possua testes cobrindo seu uso essencial e que todos estejam passando
