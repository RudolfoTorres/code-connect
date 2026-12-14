# Plano de Implementação — Página de Login (CodeConnect)

## Objetivo

Desenvolver a página de login em `apps/web` fiel ao layout de referência, utilizando **Atomic Design** com foco explícito em **reutilização direta para a futura página de cadastro** (mesmo layout base, variando banner, título/subtítulo, campos do formulário, texto do divisor social e CTA de rodapé).

Como `apps/web` ainda está no template inicial do Vite, o plano também inclui o setup obrigatório definido no `AGENTS.md`:
1. **Tailwind CSS v4** (`tailwindcss` + `@tailwindcss/vite`) com tokens de tema do CodeConnect.
2. **Vitest 4 + React Testing Library** para testes unitários colocalizados em **todos** os componentes criados, mais script `test:web` na raiz do monorepo.

---

## Pontos para Revisão / Decisões de Projeto

> [!IMPORTANT]
> **Setup de dependências em `apps/web`:** Para atender às convenções do projeto (`AGENTS.md`), serão instalados:
> - Estilização: `tailwindcss`, `@tailwindcss/vite`
> - Testes: `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`

> [!NOTE]
> **Escopo sem backend/roteador:** Como `apps/web` ainda não possui biblioteca de rotas e `apps/api` ainda não possui rotas de autenticação:
> - O `LoginForm` fará validação básica client-side (campos obrigatórios com feedback acessível) e exporá callback `onSubmit` tipado (`{ identifier, password, rememberMe }`).
> - Links (`Esqueci a senha`, `Crie seu cadastro!`) e botões sociais (`Github`, `Gmail`) aceitarão `href` / callbacks configuráveis (com padrões prontos para integração futura com roteador/OAuth).
> - `App.tsx` renderizará `LoginPage` diretamente por enquanto.

> [!NOTE]
> **Tipografia:** O layout de referência utiliza a fonte **Prompt** (Google Fonts, pesos 400, 500, 600 e 700). O plano inclui o carregamento via `<link>` no `apps/web/index.html` com fallback sans-serif.

---

## Arquitetura Atomic Design e Reuso para Cadastro

O `AuthTemplate` atua como um shell de layout desacoplado de dados específicos de login, recebendo `bannerSrc`, `bannerAlt`, `title`, `subtitle` e slots (`children`, `socialSection`, `footer`). Assim, a futura página de cadastro reutilizará o mesmo template, átomos, moléculas e o organismo `SocialAuthSection`, precisando criar apenas o organismo `RegisterForm` e a `RegisterPage`.

```mermaid
flowchart TD
    subgraph Pages["Pages (src/pages)"]
        LP["LoginPage (agora)"]
        RP["RegisterPage (futuro)"]
    end

    subgraph Templates["Templates (src/components/templates)"]
        AT["AuthTemplate\n(bannerSrc, title, subtitle,\nchildren, socialSection, footer)"]
    end

    subgraph Organisms["Organisms (src/components/organisms)"]
        LF["LoginForm"]
        RF["RegisterForm (futuro)"]
        SA["SocialAuthSection"]
    end

    subgraph Molecules["Molecules (src/components/molecules)"]
        FF["FormField"]
        SB["SocialButton"]
        TD["TextDivider"]
        AF["AuthFooterPrompt"]
    end

    subgraph Atoms["Atoms (src/components/atoms)"]
        BTN["Button"]
        INP["Input"]
        LBL["Label"]
        CHK["Checkbox"]
        LNK["Link"]
        ICN["Icon"]
    end

    LP --> AT
    LP --> LF
    LP --> SA
    LP --> AF

    RP -.-> AT
    RP -.-> RF
    RP -.-> SA
    RP -.-> AF

    LF --> FF
    LF --> CHK
    LF --> LNK
    LF --> BTN
    LF --> ICN

    SA --> TD
    SA --> SB

    FF --> LBL
    FF --> INP
    AF --> LNK
    AF --> ICN
    CHK --> ICN
```

---

## Mudanças Propostas

### 1. Configuração de Tailwind CSS v4, Tipografia e Testes

#### [MODIFY] `package.json`
- Adicionar script `"test:web": "pnpm --filter web test"`.

#### [MODIFY] `apps/web/package.json`
- Adicionar scripts `"test": "vitest run"` e `"test:watch": "vitest"`.
- Instalar `tailwindcss`, `@tailwindcss/vite`, `vitest`, `jsdom`, `@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event` como `devDependencies`.

#### [MODIFY] `apps/web/vite.config.ts`
- Registrar plugin `tailwindcss()` de `@tailwindcss/vite` junto ao `react()`.

#### [NEW] `apps/web/vitest.config.ts`
- Configurar ambiente `jsdom`, `setupFiles: ['./src/test/setup.ts']`, `css: true`, e incluir `src/**/*.test.{ts,tsx}`.

#### [NEW] `apps/web/src/test/setup.ts`
- Importar `@testing-library/jest-dom/vitest` para matchers de DOM tipados no TypeScript e no Vitest.

#### [MODIFY] `apps/web/index.html`
- Atualizar `lang="pt-BR"`, `<title>CodeConnect — Login</title>` e carregar a fonte **Prompt** (400, 500, 600, 700) via Google Fonts.

#### [MODIFY] `apps/web/src/index.css`
- Substituir o CSS template do Vite por `@import "tailwindcss";` e bloco `@theme` com os tokens visuais do CodeConnect:
  - `--color-canvas: #01080E` (fundo da viewport)
  - `--color-surface: #171D1F` (card de autenticação)
  - `--color-accent: #81FE88` (verde principal — botão e CTA)
  - `--color-accent-hover: #6EE875` (hover do botão)
  - `--color-on-accent: #132E35` (texto escuro sobre o verde)
  - `--color-ink: #E1E1E1` (títulos, labels e textos principais)
  - `--color-ink-muted: #888888` (textos secundários, bordas e divisores)
  - `--color-ink-subtle: #BCBCBC` (links secundários e legenda social)
  - `--color-field: #888888` (fundo dos inputs)
  - `--color-field-text: #171D1F` (texto e placeholder nos inputs)
  - `--color-danger: #FF6B6B` (mensagens de erro de validação)
  - `--font-sans: 'Prompt', system-ui, -apple-system, sans-serif`

#### [DELETE] `apps/web/src/App.css`
- Remover arquivo CSS avulso do template inicial do Vite (seguindo a convenção de usar Tailwind CSS sem `.css` por componente).

---

### 2. Átomos (`apps/web/src/components/atoms/`)

Todos os arquivos seguirão estritamente `verbatimModuleSyntax: true` (`import type`), `erasableSyntaxOnly: true` (sem `enum`), aspas simples e sem ponto e vírgula. Cada átomo terá seu arquivo de teste colocalizado (`*.test.tsx`).

#### [NEW] `Icon` (`Icon/Icon.tsx`, `Icon/Icon.test.tsx`)
- Renderiza ícones SVG inline (`name: 'arrow-right' | 'clipboard' | 'check'`) com `aria-hidden="true"` por padrão (ou `aria-label` quando semântico).
- `arrow-right`: seta do botão `Login →`.
- `clipboard`: ícone verde ao lado de `Crie seu cadastro!`.
- `check`: marcação do checkbox `Lembrar-me`.

#### [NEW] `Label` (`Label/Label.tsx`, `Label/Label.test.tsx`)
- Wrapper acessível para `<label>` com tipografia padrão (`text-base font-normal text-ink`).

#### [NEW] `Input` (`Input/Input.tsx`, `Input/Input.test.tsx`)
- Input estilizado (`w-full rounded bg-field px-4 py-2.5 text-sm text-field-text placeholder:text-field-text/75 focus:outline-none focus:ring-2 focus:ring-accent`), suportando estado inválido (`hasError` / `aria-invalid`) e repasse de props nativas.

#### [NEW] `Button` (`Button/Button.tsx`, `Button/Button.test.tsx`)
- Botão com variantes (`'primary'` | `'ghost'`), suporte a `fullWidth`, `trailingIcon`, `disabled` e `type` padrão `'button'`.
- Variante `'primary'`: `bg-accent text-on-accent font-semibold rounded-lg py-3 px-4 hover:bg-accent-hover transition-colors`.

#### [NEW] `Checkbox` (`Checkbox/Checkbox.tsx`, `Checkbox/Checkbox.test.tsx`)
- Checkbox nativo acessível (`<input type="checkbox" className="peer sr-only" />`) combinado com caixa visual estilizada (fundo `bg-surface`, borda `border-ink-muted`, ícone `check` em `text-ink` quando marcado, anel de foco `peer-focus-visible:ring-2 peer-focus-visible:ring-accent`) e rótulo clicável (`Lembrar-me`).

#### [NEW] `Link` (`Link/Link.tsx`, `Link/Link.test.tsx`)
- Elemento `<a>` com variantes:
  - `'subtle'`: `text-ink-subtle underline hover:text-ink` (ex.: `Esqueci a senha`)
  - `'accent'`: `text-accent font-medium hover:underline inline-flex items-center gap-2` (ex.: `Crie seu cadastro!`)

---

### 3. Moléculas (`apps/web/src/components/molecules/`)

#### [NEW] `FormField` (`FormField/FormField.tsx`, `FormField/FormField.test.tsx`)
- Compõe `Label` + `Input` + mensagem de erro opcional (`role="alert"`).
- Vincula automaticamente `htmlFor` / `id` e `aria-describedby` / `aria-invalid` quando `error` estiver presente.
- **Reuso direto:** será usado para todos os campos do formulário de cadastro (`Nome`, `Email`, `Senha`, etc.).

#### [NEW] `SocialButton` (`SocialButton/SocialButton.tsx`, `SocialButton/SocialButton.test.tsx`)
- Botão vertical (`flex flex-col items-center gap-1.5`) com `<img src={iconSrc} alt="" />` (28px–32px) e texto (`Github`, `Gmail`) com `aria-label` claro e efeito hover/focus.

#### [NEW] `TextDivider` (`TextDivider/TextDivider.tsx`, `TextDivider/TextDivider.test.tsx`)
- Divisor horizontal com linhas laterais (`h-px flex-1 bg-ink-muted/60`) e texto centralizado (`ou entre com outras contas`).

#### [NEW] `AuthFooterPrompt` (`AuthFooterPrompt/AuthFooterPrompt.tsx`, `AuthFooterPrompt/AuthFooterPrompt.test.tsx`)
- Exibe pergunta centralizada (`Ainda não tem conta?`) seguida de `Link` na variante `accent` (`Crie seu cadastro!`) com `Icon` opcional (`clipboard`).

---

### 4. Organismos (`apps/web/src/components/organisms/`)

#### [NEW] `SocialAuthSection` (`SocialAuthSection/SocialAuthSection.tsx`, `SocialAuthSection/SocialAuthSection.test.tsx`)
- Compõe `TextDivider` + grupo centralizado de `SocialButton`.
- Props:
  - `dividerText?: string` (padrão: `'ou entre com outras contas'`)
  - `providers?: ReadonlyArray<SocialProvider>` (padrão: GitHub `/github.png` e Gmail `/gmail.png`)
  - `onProviderSelect?: (providerId: string) => void`
- **Reuso direto:** a página de cadastro só precisa passar `dividerText="ou cadastre-se com outras contas"` (ou reutilizar o padrão).

#### [NEW] `LoginForm` (`LoginForm/LoginForm.tsx`, `LoginForm/LoginForm.test.tsx`)
- Compõe:
  - `FormField` para **Email ou usuário** (`placeholder="usuario123"`, `autoComplete="username"`)
  - `FormField` para **Senha** (`type="password"`, `placeholder="*******"`, `autoComplete="current-password"`)
  - Linha horizontal (`flex items-center justify-between`) com `Checkbox` (**Lembrar-me**) e `Link` (**Esqueci a senha**)
  - `Button` primário full-width com texto **Login** e `Icon name="arrow-right"`
- Validação client-side ao submeter: exibe mensagens claras em PT-BR caso `Email ou usuário` ou `Senha` estejam vazios e limpa o erro ao digitar.
- Ao passar na validação, invoca `onSubmit?.({ identifier, password, rememberMe })`.

---

### 5. Template (`apps/web/src/components/templates/`)

#### [NEW] `AuthTemplate` (`AuthTemplate/AuthTemplate.tsx`, `AuthTemplate/AuthTemplate.test.tsx`)
- Estrutura de layout reutilizável para páginas de autenticação (`Login` agora, `Cadastro` em seguida):
  ```tsx
  export type AuthTemplateProps = {
    bannerSrc: string
    bannerAlt: string
    title: string
    subtitle: string
    children: ReactNode
    socialSection?: ReactNode
    footer?: ReactNode
  }
  ```
- Layout responsivo:
  - Viewport: `min-h-screen bg-canvas flex items-center justify-center px-4 py-8`
  - Card: `w-full max-w-[996px] rounded-3xl bg-surface p-6 sm:p-10 lg:px-16 lg:py-14`
  - Grid: `grid grid-cols-1 md:grid-cols-[minmax(0,407px)_1fr] gap-8 lg:gap-14 items-center`
  - Coluna esquerda: `<aside>` com `<img src={bannerSrc} alt={bannerAlt} className="w-full h-auto rounded-lg object-cover" />` (mantendo a proporção `407x636` e o logo `code connect` já embutido no banner).
  - Coluna direita: `<section>` com `<h1>{title}</h1>`, `<p>{subtitle}</p>`, slot `{children}` (formulário), slot `{socialSection}` e slot `{footer}`.

---

### 6. Página e Entrypoint (`apps/web/src/pages/` e `apps/web/src/App.tsx`)

#### [NEW] `LoginPage` (`LoginPage/LoginPage.tsx`, `LoginPage/LoginPage.test.tsx`)
- Conecta `AuthTemplate` com:
  - `bannerSrc="/banner-login.png"`
  - `bannerAlt="Ilustração CodeConnect de uma pessoa desenvolvedora usando notebook"`
  - `title="Login"`
  - `subtitle="Boas-vindas! Faça seu login."`
  - `children={<LoginForm ... />}`
  - `socialSection={<SocialAuthSection ... />}`
  - `footer={<AuthFooterPrompt prompt="Ainda não tem conta?" actionLabel="Crie seu cadastro!" actionHref={registerHref} actionIcon="clipboard" />}`

#### [MODIFY] `apps/web/src/App.tsx`
- Substituir o boilerplate inicial do Vite para renderizar `<LoginPage />`.

---

## Plano de Verificação

### Testes Automatizados
A partir da raiz do monorepo:
1. `pnpm test:web` — executar todas as suítes Vitest + React Testing Library dos átomos, moléculas, organismos, template e `LoginPage` (renderização, props/estados, acessibilidade por role/label, validação de formulário, submissão e interações).
2. `pnpm lint` — validar Oxlint em `api` e `web` sem erros ou warnings.
3. `pnpm build` — validar checagem de tipos (`tsc -b` em `web` e `nest build` em `api`) e bundle de produção.
4. `pnpm test:api` — confirmar que nada na API foi impactado.

### Verificação Visual / Manual
- Subir o servidor de desenvolvimento (`pnpm dev:web`) e validar visualmente a página no navegador comparando lado a lado com o layout de referência:
  - Proporções do card, cores (`#01080E`, `#171D1F`, `#81FE88`, `#888888`), tipografia `Prompt`, banner lateral, inputs, checkbox `Lembrar-me`, link `Esqueci a senha`, botão `Login →`, divisor `ou entre com outras contas`, ícones `github.png` e `gmail.png`, e rodapé `Ainda não tem conta? / Crie seu cadastro!`.
  - Comportamento responsivo em telas menores (mobile/tablet) e navegação por teclado (foco visível).
