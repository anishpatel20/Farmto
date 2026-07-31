import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { CartProvider } from './context/CartContext.jsx'

// React (Frontend) Error Handling 
import ErrorBoundary from './components/ErrorBoundary.jsx'




createRoot(document.getElementById('root')).render(
  <StrictMode>

    {/* React (Frontend ) Side error handling */}
    <ErrorBoundary>

      {/* pop when buyer try to access add listing / seller pages */}
      <ToastProvider>

        {/* for login/logout and logged In user Detail is available globally */}
        <AuthProvider>

          {/* all cart function and detail we provide globally */}
          <CartProvider>


            <App />

          </CartProvider>
        </AuthProvider>
      </ToastProvider>
    </ErrorBoundary>

  </StrictMode>,
)
