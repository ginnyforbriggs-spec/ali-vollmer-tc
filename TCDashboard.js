import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const STATUS_OPTIONS = ['New', 'In Progress', 'Docs Needed', 'Fully Approved', 'Closed']
const STATUS_COLORS = {
  'New': { bg: '#FEE2E2', color: '#991B1B' },
  'In Progress': { bg: '#FEF3C7', color: '#92400E' },
  'Docs Needed': { bg: '#FFE4E6', color: '#9F1239' },
  'Fully Approved': { bg: '#D1FAE5', color: '#065F46' },
  'Closed': { bg: '#F3F4F6', color: '#374151' },
}

export default function TCDashboard() {
  const [deals, setDeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [filter, setFilter] = useState('All')
  const navigate = useNavigate()

  useEffect(() => {
    supabase.auth.getUser().then(({ data: { user } }) => setUser(user))
    fetchDeals()
  }, [])

  async function fetchDeals() {
    setLoading(true)
    const { data } = await supabase.from('ali_deals').select('*').order('created_at', { ascending: false })
    const sorted = (data || []).sort((a, b) => {
      const dA = a.form_data?.closing_date || a.form_data?.term_start
      const dB = b.form_data?.closing_date || b.form_data?.term_start
      if (!dA && !dB) return 0
      if (!dA) return 1
      if (!dB) return -1
      return new Date(dA) - new Date(dB)
    })
    setDeals(sorted)
    setLoading(false)
  }

  async function updateStatus(id, status) {
    await supabase.from('ali_deals').update({ status }).eq('id', id)
    setDeals(prev => prev.map(d => d.id === id ? { ...d, status } : d))
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  const filtered = filter === 'All' ? deals : deals.filter(d => d.status === filter)
  const getDate = (deal) => deal.form_data?.closing_date || deal.form_data?.term_end || '—'
  const getClient = (deal) => {
    const f = deal.form_data || {}
    return f.seller_name || f.buyer1_name || f.buyer_name || '—'
  }

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-brand">
            <span className="topbar-agency">THE AGENCY</span>
            <span className="topbar-group">Ali Vollmer Group — Back Office</span>
          </div>
        </div>
        <div className="topbar-right">
          <span className="topbar-user">{user?.email}</span>
          <button className="btn-ghost" onClick={signOut}>Sign Out</button>
        </div>
      </header>

      <main className="main-content">
        <div className="page-header">
          <div>
            <div className="page-eyebrow">TC Back Office</div>
            <h1 className="page-title">All Deals</h1>
            <p className="page-subtitle">Submitted by The Ali Vollmer Group — sorted by closing date</p>
          </div>
          <div className="filter-tabs">
            {['All', ...STATUS_OPTIONS].map(s => (
              <button key={s} className={`filter-tab${filter === s ? ' active' : ''}`} onClick={() => setFilter(s)}>{s}</button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="loading-state">Loading deals…</div>
        ) : filtered.length === 0 ? (
          <div className="empty-deals">
            <div className="empty-icon">📋</div>
            <p>{filter === 'All' ? 'No deals submitted yet' : `No deals with status "${filter}"`}</p>
          </div>
        ) : (
          <div className="deals-table">
            <div className="table-header tc-header">
              <span>Address</span>
              <span>Client</span>
              <span>Type</span>
              <span>Close / End Date</span>
              <span>Submitted By</span>
              <span>Status</span>
              <span>Action</span>
            </div>
            {filtered.map(deal => {
              const colors = STATUS_COLORS[deal.status] || STATUS_COLORS['New']
              return (
                <div className="table-row tc-row" key={deal.id}>
                  <span className="deal-address-cell" onClick={() => navigate(`/deal/${deal.id}`)} style={{ cursor: 'pointer' }}>
                    {deal.address || '—'}
                  </span>
                  <span>{getClient(deal)}</span>
                  <span><span className="deal-type-badge">{deal.form_type}</span></span>
                  <span>{getDate(deal)}</span>
                  <span className="created-by">{deal.submitted_by || '—'}</span>
                  <span>
                    <span className="status-badge" style={{ background: colors.bg, color: colors.color }}>
                      {deal.status}
                    </span>
                  </span>
                  <span onClick={e => e.stopPropagation()}>
                    <select
                      value={deal.status}
                      onChange={e => updateStatus(deal.id, e.target.value)}
                      className="status-select"
                    >
                      {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
