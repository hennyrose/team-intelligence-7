import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AppLayout } from './components/layout/AppLayout'
import Home from './components/pages/Home'
import Dashboard from './components/pages/Dashboard'
import KnowledgeBase from './components/pages/KnowledgeBase'
import SkillSmith from './components/pages/SkillSmith'
import TeamMemory from './components/pages/TeamMemory'
import Integrations from './components/pages/Integrations'
import { GlobalChatWidget } from './components/layout/GlobalChatWidget'
import { NotificationSystem } from './components/layout/NotificationSystem'
import { SidebarProvider } from './contexts/SidebarContext'

export default function App() {
  return (
    <BrowserRouter>
      <SidebarProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dashboard" element={
            <AppLayout>
              <Dashboard />
              <GlobalChatWidget />
              <NotificationSystem />
            </AppLayout>
          } />
          <Route path="/knowledge" element={
            <AppLayout>
              <KnowledgeBase />
              <GlobalChatWidget />
              <NotificationSystem />
            </AppLayout>
          } />
          <Route path="/skillsmith" element={
            <AppLayout>
              <SkillSmith />
              <GlobalChatWidget />
              <NotificationSystem />
            </AppLayout>
          } />
          <Route path="/memory" element={
            <AppLayout>
              <TeamMemory />
              <GlobalChatWidget />
              <NotificationSystem />
            </AppLayout>
          } />
          <Route path="/integrations" element={
            <AppLayout>
              <Integrations />
              <GlobalChatWidget />
              <NotificationSystem />
            </AppLayout>
          } />
        </Routes>
      </SidebarProvider>
    </BrowserRouter>
  )
}
