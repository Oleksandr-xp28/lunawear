import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { AuthProvider, useAuth } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { FavoritesProvider } from './context/FavoritesContext'
import { ToastProvider } from './hooks/useToast'
import Layout from './components/layout/Layout'
import { Spinner } from './components/ui'

const Home = lazy(() => import('./pages/Home'))
const Category = lazy(() => import('./pages/Category'))
const NewProducts = lazy(() => import('./pages/NewProducts'))
const Popular = lazy(() => import('./pages/Popular'))
const Product = lazy(() => import('./pages/Product'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const Favorites = lazy(() => import('./pages/Favorites'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const Account = lazy(() => import('./pages/Account'))
const AccountData = lazy(() => import('./pages/AccountData'))
const Orders = lazy(() => import('./pages/Orders'))
const PolicyPrivacy = lazy(() => import('./pages/PolicyPrivacy'))
const PolicyTerms = lazy(() => import('./pages/PolicyTerms'))
const PolicyCookies = lazy(() => import('./pages/PolicyCookies'))
const Payment = lazy(() => import('./pages/Payment'))
const Returns = lazy(() => import('./pages/Returns'))

function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f1e2d7]">
      <Spinner size={32} />
    </div>
  )
}

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingFallback />
  if (!user) return <Navigate to="/login" replace />
  return children
}

function GuestRoute({ children }) {
  const { user, loading } = useAuth()
  if (loading) return <LoadingFallback />
  if (user) return <Navigate to="/account" replace />
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <FavoritesProvider>
            <ToastProvider>
              <Suspense fallback={<LoadingFallback />}>
                <Routes>
                  <Route element={<Layout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/novinky" element={<NewProducts />} />
                    <Route path="/populyarni" element={<Popular />} />
                    <Route path="/product/:slug" element={<Product />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/checkout" element={<Checkout />} />
                    <Route path="/obrane" element={<Favorites />} />
                    <Route path="/login" element={<GuestRoute><Login /></GuestRoute>} />
                    <Route path="/register" element={<GuestRoute><Register /></GuestRoute>} />
                    <Route path="/account" element={<ProtectedRoute><Account /></ProtectedRoute>} />
                    <Route path="/account/data" element={<ProtectedRoute><AccountData /></ProtectedRoute>} />
                    <Route path="/account/orders" element={<ProtectedRoute><Orders /></ProtectedRoute>} />
                    <Route path="/privacy" element={<PolicyPrivacy />} />
                    <Route path="/terms" element={<PolicyTerms />} />
                    <Route path="/cookies" element={<PolicyCookies />} />
                    <Route path="/payment" element={<Payment />} />
                    <Route path="/returns" element={<Returns />} />
                    <Route path="/:slug" element={<Category />} />
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Route>
                </Routes>
              </Suspense>
            </ToastProvider>
          </FavoritesProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
