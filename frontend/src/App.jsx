
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Sidebar from './components/Sidebar'
import Navbar from './components/Navbar'

import Dashboard from './pages/Dashboard'
import NotificationUpload from './pages/NotificationUpload'
import DocumentUpload from './pages/DocumentUpload'
import VerificationResults from './pages/VerificationResults'
import Report from './pages/Report'

function AppLayout() {
  const [notificationFile, setNotificationFile] = useState(null)
  const [documents, setDocuments] = useState({})

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar />

      <div className="ml-64 min-h-screen">
        <Navbar />

        <main className="p-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />

            <Route
              path="/notification"
              element={
                <NotificationUpload
                  file={notificationFile}
                  setFile={setNotificationFile}
                />
              }
            />

            <Route
              path="/documents"
              element={
                <DocumentUpload
                  documents={documents}
                  setDocuments={setDocuments}
                />
              }
            />

            <Route
  path="/verification"
  element={
    <VerificationResults
      documents={documents}
      notificationFile={notificationFile}
    />
  }
/>

            <Route
  path="/reports"
  element={
    <Report
      documents={documents}
      notificationFile={notificationFile}
    />
  }
/>
          </Routes>
        </main>
      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}

export default App
