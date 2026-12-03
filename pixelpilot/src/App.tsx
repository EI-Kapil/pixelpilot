import { useState } from 'react'
import { LoginPage } from './pages/LoginPage'
import { SignupPage } from './pages/SignupPage'

function App() {
  const [page, setPage] = useState<'login' | 'signup'>('login')

  if (page === 'signup') {
    return <SignupPage onNavigateToLogin={() => setPage('login')} />
  }
  return <LoginPage onNavigateToSignup={() => setPage('signup')} />
}

export default App
