# Ruta 21 — Landing page

Página de vendas de **Ruta 21 — Tu primer mapa de la Biblia**, feita com [Astro](https://astro.build).
Gera um site 100% estático (HTML + CSS + um pouco de JS), pronto para GitHub e Vercel.

## Rodar no computador

Requer Node.js 22.23 ou mais novo (recomendado: 24 LTS).

```bash
npm install
npm run dev       # abre em http://localhost:4321
npm run build     # gera a pasta dist/
npm run preview   # serve a versão de produção localmente
```

## Dados comerciais

Tudo fica em constantes únicas em `src/config/site.ts`, usadas na página, no rodapé e nas páginas legais:

| Constante | Valor |
|---|---|
| `CHECKOUT_ESENCIAL` | https://pay.cakto.com.br/fjzy7cv_1531107 |
| `CHECKOUT_COMPLETA` | https://pay.cakto.com.br/3eezi43_1531138 |
| `PRICES` | Essencial R$ 19,90 · Completa R$ 27,90 · cada guia opcional R$ 9,90 · upgrade R$ 8,00 |
| `PAYMENT_METHODS` | Pix ou cartão de crédito à vista (sem boleto) |
| `SUPPORT_EMAIL` | rodrigotechpro@gmail.com (resposta em até 48 horas úteis) |
| `GUARANTEE_DAYS` | 7 |
| `META_PIXEL_ID` | 1175075588266403 (só PageView e ViewContent; InitiateCheckout e Purchase ficam na Cakto) |
| `SITE_URL` | https://rota-21-mu.vercel.app (troque com a variável `PUBLIC_SITE_URL` ao ter domínio próprio) |

Se algum checkout voltar a ter [colchetes] ou algum preço faltar, o build avisa ("Faltam N dados de configuração") e a página sai com `noindex`.

Os links de compra recebem `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` e `fbclid` da URL de entrada (guardados na sessão do navegador).

**Pendente:** nome legal e CNPJ do vendedor. As páginas legais dizem apenas que a venda é feita pelo produtor por meio da Cakto; preencha quando a identidade legal estiver definida.

Upgrade para Completa e guias opcionais são order bumps dentro da Cakto: a página não cobra extras.
UTMs e `fbclid` da URL da página são repassados ao link da Cakto.

Páginas legais: `/termos`, `/privacidade` e `/reembolso` (`src/pages/`). Os endereços antigos `/terminos` e `/privacidad` redirecionam (vercel.json).

## Publicar no GitHub + Vercel

1. Crie um repositório vazio no GitHub (ex.: `ruta21-landing`).
2. Nesta pasta:
   ```bash
   git init
   git add .
   git commit -m "Landing page Ruta 21"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/ruta21-landing.git
   git push -u origin main
   ```
3. Em [vercel.com/new](https://vercel.com/new), importe o repositório. O Vercel detecta Astro sozinho
   (comando `astro build`, pasta `dist`). Cadastre as variáveis de ambiente e clique em **Deploy**.
4. Em Settings → Domains, conecte seu domínio.

Cada `git push` na branch `main` publica uma nova versão automaticamente.

## Estrutura

```
src/
  config/site.ts       ← dados do vendedor, checkout, preços (via variáveis de ambiente)
  data/content.ts      ← sessões, eras, extras, FAQ
  styles/global.css    ← design system (tokens, tipografia fluida, botões, animações)
  layouts/Base.astro   ← <head>, SEO, Open Graph, JSON-LD de produto
  components/          ← uma seção por arquivo (Hero, Problem, Inside, Route, Method,
                          Includes, Offer, Faq, FinalCta, Footer, StickyBar, Book3D, Icon)
  pages/index.astro    ← monta a página
  pages/robots.txt.ts  ← robots dinâmico (bloqueia enquanto faltar configuração)
  assets/              ← imagens-fonte (o build gera AVIF/WebP em vários tamanhos)
public/                ← favicon, imagem OG, texturas SVG
vercel.json            ← cache longo para /_astro e cabeçalhos de segurança
```

## Técnicas usadas

- **Astro estático, sem framework no navegador**: cada seção só carrega o JS mínimo que usa.
- **Imagens otimizadas** com `astro:assets` (AVIF/WebP, `srcset` responsivo, lazy loading).
- **Livros 3D em CSS** (`preserve-3d`), gerados a partir das capas.
- **Animações ligadas ao scroll** (`animation-timeline: view()/scroll()`): cabeçalho que fica
  sólido, barra de progresso, revelação de seções e trilho que se desenha. Sem suporte, o
  conteúdo aparece normalmente.
- **Tipografia variável** (Fraunces + Inter, auto-hospedadas) com escala fluida via `clamp()`.
- **Cascade layers** e temas por seção via variáveis CSS (`.theme-dark`, `.theme-sand`).
- **Acordeão nativo exclusivo** (`<details name>`) com abertura animada (`::details-content`).
- **Abas acessíveis** (teclado, ARIA) com View Transitions.
- Respeita `prefers-reduced-motion`; foco visível; link "Saltar al contenido".
