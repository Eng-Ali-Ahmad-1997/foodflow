import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from 'react-query'
import { Toaster } from 'react-hot-toast'
import { AnimatePresence } from 'motion/react'
import { AuthProvider } from '@/contexts/AuthContext'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { CartProvider } from '@/contexts/CartContext'
import { SocketProvider } from '@/contexts/SocketContext'
import { NotificationProvider } from '@/contexts/NotificationContext'
import { Layout } from '@/components/layout/Layout'
import { ProtectedRoute } from '@/components/common/ProtectedRoute'
import { LoadingScreen } from '@/components/common/LoadingScreen'
import { OfflineBanner } from '@/components/common/OfflineBanner'
import { PWAPrompt } from '@/components/common/PWAPrompt'
import './styles/tailwind.css'

// Lazy load pages for code splitting
const LoginPage = lazy(() => import('@/pages/LoginPage'))
const POSPage = lazy(() => import('@/pages/POSPage'))
const TablesPage = lazy(() => import('@/pages/TablesPage'))
const MenuPage = lazy(() => import('@/pages/MenuPage'))
const OrdersPage = lazy(() => import('@/pages/OrdersPage'))
const ReportsPage = lazy(() => import('@/pages/ReportsPage'))
const InventoryPage = lazy(() => import('@/pages/InventoryPage'))
const LoyaltyPage = lazy(() => import('@/pages/LoyaltyPage'))
const SettingsPage = lazy(() => import('@/pages/SettingsPage'))
const QRMenuPage = lazy(() => import('@/pages/QRMenuPage'))
const DashboardPage = lazy(() => import('@/pages/DashboardPage'))

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      cacheTime: 1000 * 60 * 30, // 30 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          <SocketProvider>
            <CartProvider>
              <NotificationProvider>
                <BrowserRouter>
                  <OfflineBanner />
                  <PWAPrompt />
                  <Toaster
                    position="top-left"
                    toastOptions={{
                      duration: 4000,
                      style: {
                        direction: 'rtl',
                        fontFamily: 'Cairo, sans-serif',
                        background: '#1A1A2E',
                        color: '#FFFFFF',
                        border: '1px solid rgba(255,255,255,0.08)',
                      },
                      success: {
                        iconTheme: {
                          primary: '#22C55E',
                          secondary: '#1A1A2E',
                        },
                      },
                      error: {
                        iconTheme: {
                          primary: '#EF4444',
                          secondary: '#1A1A2E',
                        },
                      },
                    }}
                  />
                  <Suspense fallback={<LoadingScreen />}>
                    <Routes>
                      <Route path="/login" element={<LoginPage />} />
                      <Route path="/qr/:tableId" element={<QRMenuPage />} />
                      <Route
                        path="/*"
                        element={
                          <ProtectedRoute>
                            <Layout>
                              <AnimatePresence mode="wait">
                                <Routes>
                                  <Route path="/" element={<Navigate to="/pos" replace />} />
                                  <Route path="/dashboard" element={<DashboardPage />} />
                                  <Route path="/pos" element={<POSPage />} />
                                  <Route path="/tables" element={<TablesPage />} />
                                  <Route path="/menu" element={<MenuPage />} />
                                  <Route path="/orders" element={<OrdersPage />} />
                                  <Route path="/reports" element={<ReportsPage />} />
                                  <Route path="/inventory" element={<InventoryPage />} />
                                  <Route path="/loyalty" element={<LoyaltyPage />} />
                                  <Route path="/settings" element={<SettingsPage />} />
                                </Routes>
                              </AnimatePresence>
                            </Layout>
                          </ProtectedRoute>
                        }
                      />
                    </Routes>
                  </Suspense>
                </BrowserRouter>
              </NotificationProvider>
            </CartProvider>
          </SocketProvider>
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export default App
