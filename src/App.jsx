import { RouterProvider } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'
import { CartProvider } from './context/CartProvider'
import { GlobalStyle } from './styles/GlobalStyle'
import { theme } from './styles/theme'
import { router } from './routes'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </ThemeProvider>
  )
}

export default App
