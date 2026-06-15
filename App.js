import React, { useEffect, useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { supabase } from './lib/supabase'
import Login from './pages/Login'
import AgentDashboard from './pages/AgentDashboard'
import TCDashboard from './pages/TCDashboard'
import TCDeal from './pages/TCDeal'

// Emails that get TC (back office) access
const TC_EMAILS = ['gbaker@briggsfreeman.com', 'mvazquez@briggsfreeman.com']

export default function App() {
  const [session, setSession] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session)
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session)
    })
    return () => subscription.unsubscribe()
  }, [])

  if (loading) return <div className="app-loading">Loading…</div>

  const isTC = session && TC_EMAILS.includes(session.user.email)

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!session ? <Login /> : <Navigate to="/" />} />
        <Route path="/" element={
          !session ? <Navigate to="/login" /> :
          isTC ? <TCDashboard /> : <AgentDashboard />
        } />
        <Route path="/deal/:id" element={
          !session ? <Navigate to="/login" /> :
          isTC ? <TCDeal /> : <Navigate to="/" />
        } />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}
