import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './assets/css/style.css'
import UserProfile from '../components/basic/UserProfile'
import Logo from '../components/logo/logo'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="bg-blue-500">
      <div>
      Welcome
      </div>
      <Logo />
      <UserProfile />
      <UserProfile
      avatar='https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
      username='Savero32'
      email='test@gmail.com'
      />
      </div>
  </StrictMode>,
)
