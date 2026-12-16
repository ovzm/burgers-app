import { createBrowserRouter } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Product from './pages/Product'
import Cart from './pages/Cart'
import NotFound from './pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'cardapio', element: <Menu /> },
      { path: 'produto/:id', element: <Product /> },
      { path: 'carrinho', element: <Cart /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
