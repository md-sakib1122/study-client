import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import {
  RouterProvider,
} from "react-router";
import AuthContextProvider from './features/auth/AuthContextProvider';
import router from './routes/Router';
import ThemeContextProvider from './context/ThemeContextProvider';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthContextProvider>
      <ThemeContextProvider>
        <RouterProvider router={router} />
      </ThemeContextProvider>
    </AuthContextProvider>
  </StrictMode>,
)
