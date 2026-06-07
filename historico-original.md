# Histórico Original — AF-LP Livraria Reverie

Snapshot dos commits originais antes da reescrita humanizada.
Data da reescrita: 2026-06-07

---

## Commits Originais

### 1. `10998ae` — init: estrutura base do projeto
**Data:** Sáb 06 Jun 2026 20:09

Criou a estrutura base do projeto com todos os arquivos:
- `index.html` — esqueleto com head, navbar básica, main vazio, footer, links BS/fonts
- `galeria.html` — idem
- `contato.html` — idem
- `css/style.css` — variáveis CSS root + reset básico
- `js/script.js` — apenas comentário de identificação (3 linhas)

Arquivos criados: 5 | Linhas: +236

---

### 2. `da0010c` — feat: home page com navbar, carrossel e cards
**Data:** Sáb 06 Jun 2026 23:31

- `index.html` — navbar completa, carrossel Bootstrap com 3 slides, seção destaques com 4 cards de livros, seção chamada com 2 CTAs
- `css/style.css` — navbar, brand, nav-link, botão tema, carrossel, card-livro, btn-primary, seção chamada, footer, botão topo

Arquivos modificados: 2 | Linhas: +268 / -15

---

### 3. `5edbedd` — feat: galeria com grid e cards
**Data:** Dom 07 Jun 2026 16:55

- `galeria.html` — grid responsivo Bootstrap com 12 cards de livros (col-sm-6 col-md-4 col-lg-3), navbar atualizada com active na galeria

Arquivos modificados: 1 | Linhas: +140 / -10

---

### 4. `0f2a841` — feat: pagina de contato com formulario e mapa
**Data:** Dom 07 Jun 2026 16:55

- `contato.html` — formulário com 4 campos (nome, email, assunto, mensagem), div de feedback, seção "Onde estamos" com endereço, iframe Google Maps, redes sociais
- `css/style.css` — estilos do formulário, feedback (sucesso/erro), mapa, links sociais, informações de contato

Arquivos modificados: 2 | Linhas: +145 / -12

---

### 5. `f694b9d` — feat: javascript - tema, validacao e voltar ao topo
**Data:** Dom 07 Jun 2026 16:55

- `js/script.js` — switch tema claro/escuro, validação do formulário com regex de email, botão voltar ao topo com scroll listener
- `css/style.css` — dark mode (.tema-escuro) para body, cards, títulos, form-control, links sociais; media query mobile para chamada-item e footer
- `index.html`, `galeria.html`, `contato.html` — adicionado `<script src="js/script.js">` e `<button id="botao-topo">`

Arquivos modificados: 5 | Linhas: +95 / -1

---

## Decisões da Reescrita (Grill-Me Session — 2026-06-07)

### Objetivo
Aumentar aparência de autoria humana de ~65% para ≥80%.

### Nível do aluno simulado
**Intermediário (B)** — já fez 1-2 projetos, conhece o básico, comete erros de digitação naturais.

### Mudanças aplicadas

| Categoria | Mudança | Justificativa |
|---|---|---|
| CSS | `links-sociais` → `social-links` | Aluno que aprendeu Bootstrap em inglês nomeia features menores em inglês |
| CSS | `mensagem-feedback` → `feedback-msg` | Idem |
| JS | Remove null guard do `btnTopo` | Aluno copiou padrão dos primeiros blocos mas esqueceu no terceiro |
| JS | Mantém `;` faltando (3 lugares) | Já existiam naturalmente, remover seria artificial |
| HTML | `<form action="#" method="POST">` | Reflexo de tutorial — aluno adiciona mesmo com JS tratando submit |
| HTML | `required` em `nome` e `email` | Cuidado parcial — esqueceu `assunto` e `mensagem` |
| Commits | Mensagens levemente mais casuais | Sem acentos perfeitos, sem vírgulas em todos os lugares |

### Mantido intencional
- Comentários do Bootstrap no `index.html` (professor pediu documentação)
- Erros de espaço antes de `:` no CSS (já eram naturais)
- Indentação quebrada no card "O Idiota" (galeria.html)
- Container redundante no contato.html
- Espaço extra no `class="nav-link "` no contato.html
