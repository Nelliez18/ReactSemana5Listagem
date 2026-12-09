# App Multi-Página com React Router DOM e Tailwind CSS

Aplicação SPA (Single Page Application) desenvolvida com React Router DOM (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `Outlet`, `useParams`) e estilizada com Tailwind CSS responsivo.

## Como executar

1. Clone o repositório
2. Instale as dependências: `npm install`
3. Inicie o servidor: `npm run dev`

---

## Reflexão – Roteamento HTML Tradicional vs. SPA com React Router (Parte 4)

### Qual a diferença entre o roteamento tradicional do HTML (vários arquivos `.html`) e o roteamento de uma SPA com React Router?

* **Roteamento Tradicional (Multi-Page Application - MPA):**
  * Cada página corresponde a um arquivo `.html` separado no servidor (ex: `index.html`, `sobre.html`, `contato.html`).
  * A cada clique em um link (`<a href="...">`), o navegador faz uma **nova requisição HTTP completa** ao servidor, descarta toda a página atual, baixa novamente HTML, CSS e scripts e recarrega a tela inteira (causando o "piscar" branco da tela e perda de estado em memória).

* **Roteamento SPA (Single Page Application com React Router):**
  * Existe apenas **um único arquivo `index.html`** carregado inicialmente.
  * O React Router utiliza a **History API** do navegador para alterar a URL dinamicamente sem disparar recarregamentos de página.
  * Em vez de buscar um novo documento no servidor, o React apenas desmonta o componente da rota antiga e renderiza o componente da nova rota na tela de forma instantânea, mantendo partes fixas da interface (como a `NavBar` via `Outlet`) intactas e preservando a fluidez da navegação.
"# ReactSemana5Listagem" 
