import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { AuthProvider } from './features/auth/aut.context.jsx'
import { SongContextProvider } from './features/home/components/song.context.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
  <SongContextProvider>
  <BrowserRouter>
     <App />
  </BrowserRouter>
  </SongContextProvider>
   </AuthProvider>
 
  
)
