import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// Register service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('SW registered:', registration.scope)
      })
      .catch((error) => {
        console.log('SW registration failed:', error)
      })
  })
}

// Prevent zoom on double tap for better mobile experience
document.addEventListener('dblclick', (e) => {
  e.preventDefault()
}, { passive: false })

// Handle vibration for micro-interactions
window.vibrate = (pattern: number | number[]) => {
  if ('vibrate' in navigator) {
    navigator.vibrate(pattern)
  }
}

// Handle beforeinstallprompt for PWA
let deferredPrompt: Event | null = null
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault()
  deferredPrompt = e
})

// Expose for PWA install button
;(window as any).deferredPrompt = deferredPrompt

const root = createRoot(document.getElementById('root')!)
root.render(
  <StrictMode>
    <App />
  </StrictMode>
)
