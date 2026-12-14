import { lazy, Suspense } from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { CartProvider } from './context/CartContext.jsx'
import { ModalProvider } from './context/ModalContext.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Cart from './components/Cart.jsx'
import BackToTop from './components/BackToTop.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Preloader from './components/Preloader.jsx'
import Home from './pages/Home.jsx'

// Secondary pages load on demand so the first visit only downloads the home page.
const FullMenu = lazy(() => import('./pages/FullMenu.jsx'))
const CategoryPage = lazy(() => import('./pages/CategoryPage.jsx'))
const Visit = lazy(() => import('./pages/Visit.jsx'))

export default function App() {
  const location = useLocation()
  return (
    <CartProvider>
      <ModalProvider>
        <Preloader />
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <div key={location.pathname} className="animate-fade-in">
              <Suspense fallback={<div className="min-h-[100svh]" />}>
                <Routes location={location}>
                  <Route path="/" element={<Home />} />
                  <Route path="/menu" element={<FullMenu />} />
                  <Route path="/category/:id" element={<CategoryPage />} />
                  <Route path="/visit" element={<Visit />} />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </Suspense>
            </div>
          </main>
          <Footer />
          <Cart />
          <BackToTop />
        </div>
      </ModalProvider>
    </CartProvider>
  )
}
