import { Outlet, useLocation } from 'react-router-dom'
import Navbar from '../Navbar'
import Footer from '../Footer'
import ScrollManager from '../ScrollManager'

export default function Layout() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'

  return (
    <>
      <ScrollManager />
      <Navbar variant={isHome ? 'dark' : 'light'} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
