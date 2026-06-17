import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getIdTokenResult, onAuthStateChanged, signOut } from 'firebase/auth'
import { auth } from './lib/firebase'
import { ToastProvider } from './hooks/useToast'
import AppLayout from './components/layout/AppLayout'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Categories from './pages/Categories'
import Products from './pages/Products'
import { Button, Spinner } from './components/ui'

function LoadingScreen() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)]">
      <Spinner size={36} />
    </div>
  )
}

function AdminAccessDenied() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-4">
      <div className="max-w-md w-full border border-[var(--border)] bg-[var(--surface)] p-6 text-center">
        <h1 className="font-display text-3xl text-[var(--text)] mb-2">Admin access required</h1>
        <p className="text-sm text-[var(--text-muted)] mb-6">
          Your password is correct, but this account is not allowed into the admin panel.
          Ask the project owner to add the custom claim <span className="font-mono">admin: true</span>.
        </p>
        <Button type="button" variant="secondary" onClick={() => signOut(auth)}>
          Sign out
        </Button>
      </div>
    </div>
  )
}

function AuthGuard({ children }) {
  const [authState, setAuthState] = useState({ loading: true, user: null, isAdmin: false })

  useEffect(() => {
    let alive = true
    const unsub = onAuthStateChanged(auth, async user => {
      if (!user) {
        if (alive) setAuthState({ loading: false, user: null, isAdmin: false })
        return
      }

      try {
        const token = await getIdTokenResult(user, true)
        if (alive) {
          setAuthState({
            loading: false,
            user,
            isAdmin: token.claims.admin === true,
          })
        }
      } catch {
        if (alive) setAuthState({ loading: false, user, isAdmin: false })
      }
    })
    return () => {
      alive = false
      unsub()
    }
  }, [])

  if (authState.loading) return <LoadingScreen />

  if (!authState.user) return <Navigate to="/login" replace />
  if (!authState.isAdmin) return <AdminAccessDenied />
  return children
}

function GuestGuard({ children }) {
  const [user, setUser] = useState(undefined) // undefined = loading

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u))
    return unsub
  }, [])

  if (user === undefined) return <LoadingScreen />

  if (user) return <Navigate to="/" replace />
  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <Routes>
          <Route
            path="/login"
            element={
              <GuestGuard>
                <Login />
              </GuestGuard>
            }
          />
          <Route
            element={
              <AuthGuard>
                <AppLayout />
              </AuthGuard>
            }
          >
            <Route path="/" element={<Dashboard />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/products" element={<Products />} />
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  )
}
