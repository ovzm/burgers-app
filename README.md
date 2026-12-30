# 🍔 Burgers

Cardápio digital de uma hamburgueria fictícia de Porto Alegre. O cliente navega pelos produtos, filtra por categoria, ordena por preço ou promoção, vê os detalhes de cada item e monta o pedido no carrinho.

O layout foi criado por mim no Figma e depois implementado em React.

![Home](docs/screenshots/home.png)

## Funcionalidades

- Carrossel na home com troca automática de slides
- Atalhos para as categorias e grade com os hambúrgueres em destaque
- Página de cardápio com filtro por categoria e ordenação (mais procurados, promoções e preço)
- Filtros e ordenação salvos na URL, então dá para compartilhar o link já filtrado
- Página de detalhes do produto
- Carrinho com controle de quantidade, remoção de itens e total do pedido
- Carrinho salvo no `localStorage`, ele continua lá ao recarregar a página
- Contador de itens no ícone do carrinho
- Layout responsivo com menu mobile

## Telas

| Cardápio | Produto |
| --- | --- |
| ![Cardápio](docs/screenshots/cardapio.png) | ![Produto](docs/screenshots/produto.png) |

| Categorias | Carrinho |
| --- | --- |
| ![Categorias](docs/screenshots/menu.png) | ![Carrinho](docs/screenshots/carrinho.png) |

<p align="center">
  <img src="docs/screenshots/mobile.png" alt="Versão mobile" width="260" />
</p>

### Figma

[Ver o protótipo no Figma](https://www.figma.com/design/157KUGN80DQ6lOaVbFLXzS/Hamburgueria?node-id=0-1)

## Tecnologias

- React 19 + Vite
- React Router
- styled-components
- Context API + `useReducer` para o carrinho
- Vitest para os testes
- Oxlint
- GitHub Actions (lint, testes e build a cada push)

## Como rodar

Precisa do Node.js 20 ou superior.

```bash
git clone https://github.com/ovzm/burgers-app.git
cd burgers-app
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`.

### Outros comandos

```bash
npm test         # roda os testes
npm run lint     # verifica o código
npm run build    # gera a versão de produção em dist/
```

## Estrutura

```
src/
├── assets/        imagens, ícones e logo
├── components/    componentes usados em mais de uma página (Navbar, Footer, ProductCard...)
├── context/       provider e reducer do carrinho
├── data/          produtos e categorias do cardápio
├── hooks/         useCart
├── pages/         Home, Menu, Product, Cart e NotFound
├── styles/        tema e estilos globais
└── utils/         formatação de preço e ordenação
```

## Próximos passos

- [ ] API para produtos e pedidos
- [ ] Login de clientes
- [ ] Deploy

---

Feito por [Victor Zawacki Monteiro](https://www.linkedin.com/in/victor-zawacki-monteiro-69aa19262/)
