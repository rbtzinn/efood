# efood (React + Vite + styled-components)

Projeto pronto baseado no layout do Figma/PDF, com as páginas e fluxos:
- Home (destaque da semana + lista de restaurantes)
- Detalhe do restaurante (produtos com "Mais detalhes")
- Detalhe do produto (descrição + adicionar ao carrinho)
- Carrinho
- Entrega (endereço)
- Pagamento
- Sucesso do pedido

## Rodar localmente
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy (Vercel)
1. Crie um repositório no GitHub/GitLab/Bitbucket e suba os arquivos.
2. No Vercel, clique em **New Project** → **Import Git Repository** e selecione o repositório.
3. Framework: **Vite**. Build command: `vite build`. Output dir: `dist/` (já é o default sugerido).
4. Conclua o deploy. O link do projeto será gerado pela Vercel.

## Observações
- Estilização feita com `styled-components` e navegação com `react-router-dom`.
- Carrinho simples com Context API + localStorage.
- Imagens são placeholders em `public/assets`.