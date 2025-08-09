import { Route, Routes, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/layout/Layout'
import Landing from './pages/Landing'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/dashboard/Overview'
import Library from './pages/automations/Library'
import CreateAutomation from './pages/automations/Create'
import AutomationsList from './pages/automations/List'
import AutomationDetail from './pages/automations/Detail'
import CalendarPage from './pages/scheduler/Calendar'
import GameSolver from './pages/game/Solver'
import Integrations from './pages/integrations/Index'
import NotificationsPage from './pages/notifications/Index'
import Profile from './pages/profile/Index'
import Admin from './pages/admin/Index'

export default function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route element={<Layout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/automations" element={<AutomationsList />} />
          <Route path="/automations/library" element={<Library />} />
          <Route path="/automations/create" element={<CreateAutomation />} />
          <Route path="/automations/:id" element={<AutomationDetail />} />
          <Route path="/scheduler" element={<CalendarPage />} />
          <Route path="/game" element={<GameSolver />} />
          <Route path="/integrations" element={<Integrations />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/admin" element={<Admin />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}
