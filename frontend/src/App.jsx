import { useState } from 'react'

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Outlet,
} from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'

import Dashboard from './pages/Dashboard'
import NotificationUpload from './pages/NotificationUpload'
import DocumentUpload from './pages/DocumentUpload'
import VerificationResults from './pages/VerificationResults'
import Report from './pages/Report'
import Settings from './pages/Settings'
import HelpSupport from './pages/HelpSupport'

// PROTECTED ROUTES

function ProtectedRoute({ user }) {
  if (!user) {
    return <Navigate to="/login" replace />
  }

  return <Outlet />
}

// DASHBOARD LAYOUT

function AppLayout({ user, onLogout }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-slate-50">

      <Sidebar
        user={user}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="min-h-screen min-w-0 lg:ml-64">

        <Navbar
          user={user}
          onLogout={onLogout}
          onMenuClick={() => setSidebarOpen(true)}
        />

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>

      </div>

    </div>
  )
}

// MAIN APPLICATION

function AppRoutes() {

  // AUTHENTICATION STATE

  const [user, setUser] = useState(null)

  // APPLICATION STATE

  const [notificationFile, setNotificationFile] = useState(null)
  const [documents, setDocuments] = useState({})

  // LOGIN

  const handleLogin = (userData) => {
    setUser(userData)
  }

  // LOGOUT

  const handleLogout = () => {
    setUser(null)
    setNotificationFile(null)
    setDocuments({})
  }
  const handleNewApplication = () => {
  setNotificationFile(null)
  setDocuments({})
}

  return (
    <Routes>

      {/* PUBLIC ROUTES */}
      
      <Route
        path="/"
        element={<Landing />}
      />

      <Route
        path="/login"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Login onLogin={handleLogin} />
          )
        }
      />

      <Route
        path="/register"
        element={
          user ? (
            <Navigate to="/dashboard" replace />
          ) : (
            <Register onLogin={handleLogin} />
          )
        }
      />

      {/* PROTECTED ROUTES */}

      <Route element={<ProtectedRoute user={user} />}>

        <Route
          element={
            <AppLayout
              user={user}
              onLogout={handleLogout}
            />
          }
        >

          {/* DASHBOARD */}

          <Route
  path="/dashboard"
  element={
    <Dashboard
      user={user}
      notificationFile={notificationFile}
      documents={documents}
      onNewApplication={handleNewApplication}
    />
  }
/>

          {/* NOTIFICATION UPLOAD */}

          <Route
            path="/notification"
            element={
              <NotificationUpload
                file={notificationFile}
                setFile={setNotificationFile}
              />
            }
          />

          {/* DOCUMENT UPLOAD */}

          <Route
            path="/documents"
            element={
              <DocumentUpload
                documents={documents}
                setDocuments={setDocuments}
              />
            }
          />

          {/* VERIFICATION RESULTS */}

          <Route
            path="/verification"
            element={
              <VerificationResults
                documents={documents}
                notificationFile={notificationFile}
              />
            }
          />

          {/* REPORTS */}

          <Route
            path="/reports"
            element={
              <Report
                documents={documents}
                notificationFile={notificationFile}
              />
            }
          />
<Route
  path="/settings"
  element={<Settings user={user} />}
/>

<Route
  path="/help"
  element={<HelpSupport />}
/>
        </Route>

      </Route>

      {/* INVALID ROUTES */}

      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  )
}

// APP ENTRY POINT

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App