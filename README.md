# Portfolio Analista de Dados

Este repositório contém o código fonte de um portfólio de um analista de dados construído com **React** e **TypeScript**, utilizando **Vite** como bundler. O objetivo do projeto é apresentar projetos, habilidades e informações de contato de forma interativa e responsiva.

## Estrutura do Projeto

- `client/` - aplicação frontend em React/TypeScript.
  - `src/` - código-fonte principal, incluindo componentes, páginas, hooks e contextos.
  - `public/` - arquivos estáticos e recursos públicos.
- `server/` - código do servidor (se houver integração back-end, como APIs simples).
- `shared/` - constantes e utilitários compartilhados entre cliente e servidor.
- `package.json`, `pnpm-lock.yaml` - configuração e dependências de pacotes.
- `tsconfig.json`, `tsconfig.node.json` - configurações do TypeScript.
- `vite.config.ts` - configuração do Vite.
- `components.json`, `portfolio-content.json`, `ideas.md` - arquivos adicionais de dados e ideias.

## Tecnologias

- React 18
- TypeScript
- Vite
- PNPM
- Tailwind CSS (ou outra biblioteca de estilos, conforme o projeto)

## Scripts

No diretório raiz, use o gerenciador de pacotes PNPM:

```bash
pnpm install        # instala as dependências
pnpm dev            # inicia o servidor de desenvolvimento
pnpm build          # gera build de produção
pnpm preview        # visualiza o build de produção localmente
pnpm lint           # executa lint (se configurado)
pnpm test           # executa testes (se houver)
```

## Desenvolvimento

1. Clone este repositório
   ```bash
   git clone <url-do-repo>
   cd portfolio-analista-dados
   ```
2. Instale dependências
   ```bash
   pnpm install
   ```
3. Inicie em modo de desenvolvimento
   ```bash
   pnpm dev
   ```
4. Abra [http://localhost:5173](http://localhost:5173) no navegador.

## Contribuição

Contribuições são bem-vindas. Sinta-se à vontade para abrir issues ou pull requests com melhorias, correções ou novas funcionalidades.

## Licença

Este projeto está licenciado sob a [MIT License](LICENSE) (crie um arquivo LICENSE se necessário).

---

_Feito com muito café por um analista de dados._
