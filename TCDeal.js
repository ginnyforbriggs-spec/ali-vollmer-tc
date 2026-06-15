import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const STATUS_OPTIONS = ['New', 'In Progress', 'Docs Needed', 'Fully Approved', 'Closed']
const STATUS_COLORS = {
  'New': { bg: '#FEE2E2', color: '#991B1B' },
  'In Progress': { bg: '#FEF3C7', color: '#92400E' },
  'Docs Needed': { bg: '#FFE4E6', color: '#9F1239' },
  'Fully Approved': { bg: '#D1FAE5', color: '#065F46' },
  'Closed': { bg: '#F3F4F6', color: '#374151' },
}

function FieldRow({ label, value }) {
  if (!value || value === '' || value === 'No' && label.startsWith('Additional')) return null
  return (
    <div className="detail-field">
      <div className="detail-label">{label}</div>
      <div className="detail-value">{Array.isArray(value) ? value.join(', ') : value}</div>
    </div>
  )
}

export default function TCDeal() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [deal, setDeal] = useState(null)
  const [notes, setNotes] = useState('')
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => { fetchDeal() }, [id])

  async function fetchDeal() {
    const { data } = await supabase.from('ali_deals').select('*').eq('id', id).single()
    if (data) { setDeal(data); setNotes(data.tc_notes || '') }
  }

  async function updateStatus(status) {
    await supabase.from('ali_deals').update({ status }).eq('id', id)
    setDeal(prev => ({ ...prev, status }))
  }

  async function saveNotes() {
    setSaving(true)
    await supabase.from('ali_deals').update({ tc_notes: notes }).eq('id', id)
    setSaving(false); setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  if (!deal) return <div className="loading-state">Loading…</div>

  const f = deal.form_data || {}
  const colors = STATUS_COLORS[deal.status] || STATUS_COLORS['New']

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <button className="btn-ghost back-btn" onClick={() => navigate('/')}>← All Deals</button>
          <div className="topbar-divider" />
          <div className="topbar-brand">
            <span className="topbar-agency">THE AGENCY</span>
            <span className="topbar-group">{deal.address || 'Deal Detail'}</span>
          </div>
        </div>
        <div className="topbar-right">
          <div style={{ display: 'flex', gap: 6 }}>
            {STATUS_OPTIONS.map(s => (
              <button key={s} onClick={() => updateStatus(s)}
                style={{
                  padding: '5px 10px', borderRadius: 2, cursor: 'pointer',
                  border: deal.status === s ? 'none' : '1px solid rgba(255,255,255,0.2)',
                  background: deal.status === s ? STATUS_COLORS[s].bg : 'transparent',
                  color: deal.status === s ? STATUS_COLORS[s].color : 'rgba(255,255,255,0.6)',
                  fontSize: 9, fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase',
                  fontFamily: 'var(--font-sans)'
                }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="deal-detail-layout">
          <div className="detail-card">
            <div className="detail-card-header">
              <span>{deal.form_type}</span>
              <span className="status-badge" style={{ background: colors.bg, color: colors.color }}>{deal.status}</span>
            </div>
            <div className="detail-card-body">
              <p className="detail-meta">Submitted by {deal.submitted_by} · {new Date(deal.created_at).toLocaleDateString()}</p>

              {deal.form_type === 'Listing Agreement' && <>
                <div className="detail-section">Agent</div>
                <FieldRow label="Agent Name" value={f.agent_name} />
                <FieldRow label="Agent Email" value={f.agent_email} />
                <div className="detail-section">Seller</div>
                <FieldRow label="Seller Name" value={f.seller_name} />
                <FieldRow label="Second Seller" value={f.seller_name_2} />
                <FieldRow label="Seller Address" value={f.seller_address} />
                <FieldRow label="Seller Phone" value={f.seller_phone} />
                <FieldRow label="Seller Phone 2" value={f.seller_phone_2} />
                <FieldRow label="Seller Email" value={f.seller_email} />
                <FieldRow label="Seller Email 2" value={f.seller_email_2} />
                <div className="detail-section">Property</div>
                <FieldRow label="Listing Address" value={f.property_address} />
                <FieldRow label="List Price" value={f.list_price} />
                <FieldRow label="Title Company" value={f.title_company} />
                <FieldRow label="Exclusions" value={f.exclusions} />
                <FieldRow label="Exclusion Detail" value={f.exclusions_detail} />
                <FieldRow label="HOA" value={f.hoa} />
                <FieldRow label="Condo" value={f.condo} />
                <FieldRow label="PID/MUD" value={f.pid_mud} />
                <FieldRow label="Existing Survey" value={f.existing_survey} />
                <FieldRow label="Disclosure Exemption" value={f.disclosure_exemption} />
                <FieldRow label="FIRPTA" value={f.firpta} />
                <div className="detail-section">Listing Terms</div>
                <FieldRow label="Term Start" value={f.term_start} />
                <FieldRow label="Term End" value={f.term_end} />
                <FieldRow label="Listing Broker Comp" value={f.listing_broker_comp} />
                <FieldRow label="Buying Broker Comp" value={f.buying_broker_comp} />
                <FieldRow label="Protection Period" value={f.protection_period} />
                <FieldRow label="MLS Type" value={f.mls_type} />
                <FieldRow label="Broker Bay" value={f.broker_bay} />
                <FieldRow label="Showings Schedule" value={f.showings_schedule} />
                <FieldRow label="Keybox" value={f.keybox} />
                <FieldRow label="Seller Shares Comp" value={f.seller_share_comp} />
                <FieldRow label="Financing Types" value={f.financing_types} />
                <FieldRow label="Referral" value={f.referral} />
                <FieldRow label="Notes" value={f.notes} />
              </>}

              {deal.form_type === 'Offer' && <>
                <div className="detail-section">Agents</div>
                <FieldRow label="Listing Agent" value={f.listing_agent_name} />
                <FieldRow label="Listing Agent Email" value={f.listing_agent_email} />
                <FieldRow label="Buyer Agent" value={f.buyer_agent_name} />
                <FieldRow label="Buyer Agent Email" value={f.buyer_agent_email} />
                <div className="detail-section">Buyers</div>
                <FieldRow label="Buyer 1" value={f.buyer1_name} />
                <FieldRow label="Buyer 1 Email" value={f.buyer1_email} />
                <FieldRow label="Buyer 1 Phone" value={f.buyer1_phone} />
                <FieldRow label="Buyer 2" value={f.buyer2_name} />
                <FieldRow label="Buyer 2 Email" value={f.buyer2_email} />
                <FieldRow label="Buyer 2 Phone" value={f.buyer2_phone} />
                <div className="detail-section">Property & Offer</div>
                <FieldRow label="Property Address" value={f.property_address} />
                <FieldRow label="In MLS" value={f.in_mls} />
                <FieldRow label="MLS #" value={f.mls_number} />
                <FieldRow label="Sales Price" value={f.sales_price} />
                <FieldRow label="Cash Deal" value={f.is_cash} />
                <FieldRow label="Finance Days" value={f.finance_days} />
                <FieldRow label="Loan Term" value={f.loan_term} />
                <FieldRow label="Interest Rate" value={f.interest_rate} />
                <FieldRow label="Money Down" value={f.money_down} />
                <FieldRow label="Option $" value={f.option_fee} />
                <FieldRow label="Earnest $" value={f.earnest} />
                <FieldRow label="Option Days" value={f.option_days} />
                <FieldRow label="Closing Date" value={f.closing_date} />
                <FieldRow label="Possession" value={f.possession} />
                <div className="detail-section">Title & Survey</div>
                <FieldRow label="Title Company" value={f.title_company} />
                <FieldRow label="Who Pays Title" value={f.who_pays_title} />
                <FieldRow label="Shortages Endorsement" value={f.shortages_endorsement} />
                <FieldRow label="Shortages Payer" value={f.shortages_payer} />
                <FieldRow label="Survey" value={f.survey} />
                <FieldRow label="Survey Denial Payer" value={f.survey_denial_payer} />
                <FieldRow label="Home Warranty Credit" value={f.home_warranty_credit} />
                <div className="detail-section">Commission</div>
                <FieldRow label="Commission %" value={f.commission_pct} />
                <FieldRow label="Commission Payer" value={f.commission_payer} />
                <FieldRow label="Referral" value={f.referral} />
                <FieldRow label="Notes" value={f.notes} />
              </>}

              {deal.form_type === 'Buyer Rep Agreement' && <>
                <div className="detail-section">Agent</div>
                <FieldRow label="Agent Name" value={f.agent_name} />
                <FieldRow label="Agent Email" value={f.agent_email} />
                <div className="detail-section">Buyer</div>
                <FieldRow label="Buyer Name" value={f.buyer_name} />
                <FieldRow label="Additional Buyer" value={f.buyer_name_2} />
                <FieldRow label="Buyer Address" value={f.buyer_address} />
                <FieldRow label="Buyer Phone" value={f.buyer_phone} />
                <FieldRow label="Buyer Phone 2" value={f.buyer_phone_2} />
                <FieldRow label="Buyer Email" value={f.buyer_email} />
                <FieldRow label="Market Area" value={f.market_area} />
                <div className="detail-section">Agreement Terms</div>
                <FieldRow label="Term Start" value={f.term_start} />
                <FieldRow label="Term End" value={f.term_end} />
                <FieldRow label="Commission %" value={f.commission_pct} />
                <FieldRow label="Other Fees" value={f.other_fees} />
                <FieldRow label="Protection Period" value={f.protection_period} />
                <FieldRow label="Referral" value={f.referral} />
                <FieldRow label="Notes" value={f.notes} />
              </>}
            </div>
          </div>

          <div className="detail-sidebar">
            <div className="detail-card">
              <div className="detail-card-header">TC Notes</div>
              <div className="detail-card-body">
                <textarea
                  value={notes}
                  onChange={e => setNotes(e.target.value)}
                  rows={8}
                  placeholder="Add notes visible to Ali's team…"
                  style={{ width: '100%', fontFamily: 'var(--font-sans)', fontSize: 13, padding: '10px', border: '1px solid var(--border)', borderRadius: 2, resize: 'vertical', outline: 'none' }}
                />
                <button className={`btn-primary${saved ? ' saved' : ''}`} onClick={saveNotes} disabled={saving} style={{ marginTop: 10, width: '100%' }}>
                  {saved ? '✓ Saved' : saving ? 'Saving…' : 'Save Notes'}
                </button>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 8 }}>Notes are visible to Ali's team on their dashboard.</p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
