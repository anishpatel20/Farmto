import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { ToastProvider } from './context/ToastContext.jsx'
import { CartProvider } from './context/CartContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>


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

  </StrictMode>,
)
