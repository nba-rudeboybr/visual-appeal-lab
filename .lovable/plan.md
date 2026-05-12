
# Landing page de apresentação — DailyQuest

Transformar o projeto atual (página em branco) numa landing page moderna que **apresenta** o DailyQuest — sem CTAs de download, foco em mostrar o conceito, funcionalidades e telas do app de forma visualmente impactante.

## Direção visual

- **Tema**: dark, energético e gamificado, inspirado no banner enviado.
- **Paleta** (tokens em `src/styles.css`, oklch): roxo elétrico `#7c5cff`, verde menta `#00d4aa`, dourado XP `#f4c430`, fundo profundo `#0a0e17`.
- **Tipografia**: Outfit (display, pesos 600-800) + JetBrains Mono (acentos técnicos), via Google Fonts.
- **Atmosfera**: gradientes radiais, grid sutil de fundo, glows em volta dos elementos-chave, blobs animados, partículas suaves.
- **Movimento**: framer-motion para fade/slide on scroll, hover-lift nos cards, parallax leve nos mockups, barra de XP animando, contagem de números.

## Estrutura da página (single-page, seções ancoradas)

1. **Hero**
   - Título grande com gradiente: "Transforme sua rotina em uma quest diária."
   - Subtítulo curto sobre XP, streaks e ranking com amigos.
   - Badges flutuantes (Streak 🔥 7d, +120 XP, Nível 12) em volta de um mockup central de celular animado.
   - Sem botão de download — apenas chip "Projeto acadêmico · UNASP · Programação Mobile".

2. **O Problema → A Solução** (split em duas colunas)
   - Cartão "Problema" e cartão "Solução" lado a lado, com ícones e tipografia hierárquica.

3. **Funcionalidades principais** (5 cards)
   - Desafios, Ranking, Moedas & Loja, Streak & Conquistas, Amigos & IA.
   - Cards com border gradient, ícone grande, hover scale, glow no accent.

4. **Mockups das telas** — *seção de destaque*
   - 4 mockups de celular renderizados em **SVG/HTML real** (não imagens estáticas), com molduras realistas (notch, dynamic island, sombra, brilho de tela), cada um exibindo uma tela:
     - **Home**: desafio do dia, barra XP animada, nível, lista de tarefas.
     - **Ranking**: top 3 com pódio, avatares, "Você" destacado.
     - **Perfil**: avatar com aura, stats (moedas, streak, conquistas), badges.
     - **Loja**: itens cosméticos com preço em moedas, item destacado.
   - Layout com phones em leque/escalonado (não fileira plana), com parallax sutil ao rolar e profundidade (z-index + blur nos laterais).

5. **Diferenciais** — lista visual com ícones (IA, anti-trapaça, conquistas).

6. **Público-alvo** — bloco com ilustração tipográfica grande.

7. **Stack tecnológica** — chips estilizados (Kotlin, Jetpack, Firebase, IA, CameraX) com ícones.

8. **Footer** — créditos do projeto (UNASP, Programação Mobile, Semana da Computação). Sem CTA de download.

## Arquitetura técnica

- TanStack Start, rota única em `src/routes/index.tsx`.
- Componentes em `src/components/landing/`:
  - `Hero.tsx`, `ProblemSolution.tsx`, `Features.tsx`, `Mockups.tsx`, `PhoneFrame.tsx`, `screens/HomeScreen.tsx`, `screens/RankScreen.tsx`, `screens/ProfileScreen.tsx`, `screens/StoreScreen.tsx`, `Differentials.tsx`, `Audience.tsx`, `TechStack.tsx`, `Footer.tsx`.
- Tokens semânticos no `src/styles.css` (oklch): `--accent`, `--accent-2`, `--gold`, `--bg-deep`, `--bg-card`, gradientes (`--gradient-primary`, `--gradient-hero`), shadows (`--shadow-glow`, `--shadow-card`).
- Animações via `framer-motion` (já comum) + utilitários CSS (`fade-in`, `hover-scale`, glow keyframes).
- SEO: `head()` da rota com `<title>`, description, og:title/description (PT-BR).

## Fora de escopo

- Sem botões "Baixar app", "Get it on Google Play" etc.
- Sem backend / autenticação.
- Sem geração de imagens de mockup — telas serão construídas em código (mais nítidas e responsivas).
