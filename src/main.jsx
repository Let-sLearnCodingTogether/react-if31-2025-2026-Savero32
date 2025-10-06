import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/style.css'
import Login from './pages/public/authentication/login/Login'
import UserProfile from '../components/basic/UserProfile'


createRoot(document.getElementById('root')).render(
  <StrictMode>
      <div>
      
      <UserProfile />
      <Login />
      </div>
  </StrictMode>,
)
