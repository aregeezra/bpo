import { Route, Routes } from 'react-router-dom'
import { AuthProvider } from './auth/AuthProvider'
import { Layout } from './components/Layout'
import { RequireAuth } from './components/RequireAuth'
import { Calls } from './pages/Calls'
import { Contacts } from './pages/Contacts'
import { Dashboard } from './pages/Dashboard'
import { Inbox } from './pages/Inbox'
import { Integrations } from './pages/Integrations'
import { Leads } from './pages/Leads'
import { Login } from './pages/Login'
import { Reports } from './pages/Reports'
import { Tickets } from './pages/Tickets'

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route element={<RequireAuth />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/inbox" element={<Inbox />} />
            <Route path="/tickets" element={<Tickets />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/leads" element={<Leads />} />
            <Route path="/calls" element={<Calls />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/integrations" element={<Integrations />} />
          </Route>
        </Route>
      </Routes>
    </AuthProvider>
  )
}
