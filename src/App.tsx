import { Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Calls } from './pages/Calls'
import { Contacts } from './pages/Contacts'
import { Dashboard } from './pages/Dashboard'
import { Leads } from './pages/Leads'
import { Reports } from './pages/Reports'
import { Tickets } from './pages/Tickets'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/tickets" element={<Tickets />} />
        <Route path="/contacts" element={<Contacts />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/calls" element={<Calls />} />
        <Route path="/reports" element={<Reports />} />
      </Route>
    </Routes>
  )
}
