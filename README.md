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

## Configurar antes de anunciar

Todos os dados que mudam por vendedor ficam em **variáveis de ambiente** (veja `.env.example`):

| Variável | O que é |
|---|---|
| `PUBLIC_SITE_URL` | Domínio final, ex.: `https://www.ruta21.com` |
| `PUBLIC_CHECKOUT_ESENCIAL` | Link do checkout Cakto, oferta Esencial (US$9,90) |
| `PUBLIC_CHECKOUT_COMPLETA` | Link do checkout Cakto, oferta Completa (US$14,90) |
| `PUBLIC_SUPPORT_EMAIL` | E-mail de suporte |
| `PUBLIC_SELLER_NAME` | Nome do vendedor |
| `PUBLIC_GUARANTEE_DAYS` | Dias de garantia (o mesmo número configurado na Cakto) |
| `PUBLIC_URL_TERMS` / `PUBLIC_URL_PRIVACY` / `PUBLIC_URL_REFUND` | Links das páginas legais |

**Trava de segurança:** enquanto qualquer valor estiver faltando, a página é publicada com
`noindex`, o `robots.txt` bloqueia buscadores, o build mostra um aviso no terminal e o botão
de compra não leva a lugar nenhum (aparece "Vista previa: faltan los enlaces de checkout").

- **Local:** copie `.env.example` para `.env` e preencha.
- **Vercel:** Project → Settings → Environment Variables. Depois, faça um novo deploy.

Preços e textos ficam em `src/config/site.ts` e `src/data/content.ts`.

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

## Pixel / rastreamento

O botão de compra já chama `fbq('track', 'InitiateCheckout')` **se** o Pixel da Meta estiver
instalado na página. Instale o Pixel somente com o ID real e teste os eventos antes de anunciar.
UTMs da URL (`?utm_source=...`) são repassadas automaticamente para o link do checkout.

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
