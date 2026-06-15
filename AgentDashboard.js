import React, { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

const STATUS_COLORS = {
  'New': { bg: '#FEE2E2', color: '#991B1B' },
  'In Progress': { bg: '#FEF3C7', color: '#92400E' },
  'Docs Needed': { bg: '#FFE4E6', color: '#9F1239' },
  'Fully Approved': { bg: '#D1FAE5', color: '#065F46' },
  'Closed': { bg: '#F3F4F6', color: '#374151' },
}

const FORM_TYPES = ['Listing Agreement', 'Offer', 'Buyer Rep Agreement']

// ── Listing Form ──────────────────────────────────────────
function ListingForm({ onSubmit, onCancel, submitting }) {
  const [f, setF] = useState({
    agent_name: '', agent_email: '', seller_name: '', seller_name_2: '',
    seller_address: '', seller_phone: '', seller_phone_2: '', seller_email: '',
    seller_email_2: '', property_address: '', exclusions: 'No', exclusions_detail: '',
    hoa: 'No', title_company: '', list_price: '', term_start: '', term_end: '',
    listing_broker_comp: '', buying_broker_comp: '', protection_period: '',
    mls_type: 'MLS', broker_bay: 'Yes', showings_schedule: '', keybox: 'Yes',
    financing_types: [], seller_share_comp: 'Does Authorize', pid_mud: 'No',
    existing_survey: 'No', disclosure_exemption: 'No', condo: 'No',
    firpta: 'No', referral: 'No', notes: ''
  })
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))
  const toggleFinancing = (v) => setF(p => ({
    ...p,
    financing_types: p.financing_types.includes(v)
      ? p.financing_types.filter(x => x !== v)
      : [...p.financing_types, v]
  }))

  return (
    <div className="form-body">
      <div className="form-section-title">Agent Information</div>
      <div className="form-grid">
        <div className="form-group"><label>Agent Name *</label><input value={f.agent_name} onChange={e => set('agent_name', e.target.value)} /></div>
        <div className="form-group"><label>Agent Email *</label><input type="email" value={f.agent_email} onChange={e => set('agent_email', e.target.value)} /></div>
      </div>

      <div className="form-section-title">Seller Information</div>
      <div className="form-grid">
        <div className="form-group"><label>Seller Name *</label><input value={f.seller_name} onChange={e => set('seller_name', e.target.value)} /></div>
        <div className="form-group"><label>Second Seller Name</label><input value={f.seller_name_2} onChange={e => set('seller_name_2', e.target.value)} /></div>
        <div className="form-group full"><label>Seller Primary Address *</label><input value={f.seller_address} onChange={e => set('seller_address', e.target.value)} /></div>
        <div className="form-group"><label>Seller Phone *</label><input value={f.seller_phone} onChange={e => set('seller_phone', e.target.value)} /></div>
        <div className="form-group"><label>Seller Phone 2</label><input value={f.seller_phone_2} onChange={e => set('seller_phone_2', e.target.value)} /></div>
        <div className="form-group"><label>Seller Email *</label><input type="email" value={f.seller_email} onChange={e => set('seller_email', e.target.value)} /></div>
        <div className="form-group"><label>Seller Email 2</label><input type="email" value={f.seller_email_2} onChange={e => set('seller_email_2', e.target.value)} /></div>
      </div>

      <div className="form-section-title">Property Details</div>
      <div className="form-grid">
        <div className="form-group full"><label>Listing Property Address *</label><input value={f.property_address} onChange={e => set('property_address', e.target.value)} /></div>
        <div className="form-group"><label>List Price *</label><input value={f.list_price} onChange={e => set('list_price', e.target.value)} placeholder="$0,000,000" /></div>
        <div className="form-group"><label>Preferred Title Company *</label><input value={f.title_company} onChange={e => set('title_company', e.target.value)} placeholder="Default: Momentous Title" /></div>
        <div className="form-group"><label>Any Exclusions?</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.exclusions===v} onChange={() => set('exclusions',v)} />{v}</label>)}
          </div>
        </div>
        {f.exclusions === 'Yes' && <div className="form-group"><label>What are the exclusions?</label><input value={f.exclusions_detail} onChange={e => set('exclusions_detail', e.target.value)} /></div>}
        <div className="form-group"><label>HOA?</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.hoa===v} onChange={() => set('hoa',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>Is this property a condo?</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.condo===v} onChange={() => set('condo',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>PID, MUD or other district?</label>
          <div className="radio-group">
            {['Yes','No','Not Sure'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.pid_mud===v} onChange={() => set('pid_mud',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>Existing survey on property?</label>
          <div className="radio-group">
            {['Yes','No','Not Sure'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.existing_survey===v} onChange={() => set('existing_survey',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>Exemption to Seller's Disclosure?</label>
          <div className="radio-group">
            {['Yes','No','Not Sure'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.disclosure_exemption===v} onChange={() => set('disclosure_exemption',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>FIRPTA required?</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.firpta===v} onChange={() => set('firpta',v)} />{v}</label>)}
          </div>
        </div>
      </div>

      <div className="form-section-title">Listing Terms</div>
      <div className="form-grid">
        <div className="form-group"><label>Term Start Date *</label><input type="date" value={f.term_start} onChange={e => set('term_start', e.target.value)} /></div>
        <div className="form-group"><label>Term End Date *</label><input type="date" value={f.term_end} onChange={e => set('term_end', e.target.value)} /></div>
        <div className="form-group"><label>Listing Broker Compensation *</label><input value={f.listing_broker_comp} onChange={e => set('listing_broker_comp', e.target.value)} /></div>
        <div className="form-group"><label>Buying Broker Compensation *</label><input value={f.buying_broker_comp} onChange={e => set('buying_broker_comp', e.target.value)} /></div>
        <div className="form-group"><label>Protection Period (days)</label><input value={f.protection_period} onChange={e => set('protection_period', e.target.value)} placeholder="Default: 90 days" /></div>
        <div className="form-group"><label>MLS or Hip Pocket?</label>
          <div className="radio-group">
            {['MLS','Hip Pocket/Non-MLS Listing'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.mls_type===v} onChange={() => set('mls_type',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>Using Broker Bay for showings?</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.broker_bay===v} onChange={() => set('broker_bay',v)} />{v}</label>)}
          </div>
        </div>
        {f.broker_bay === 'No' && <div className="form-group"><label>How will showings be scheduled?</label><input value={f.showings_schedule} onChange={e => set('showings_schedule', e.target.value)} /></div>}
        <div className="form-group"><label>Keybox authorized?</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.keybox===v} onChange={() => set('keybox',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>Seller authorizes sharing buyer broker comp?</label>
          <div className="radio-group">
            {['Does Authorize','Does Not Authorize'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.seller_share_comp===v} onChange={() => set('seller_share_comp',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group full"><label>Financing types authorized (check all)</label>
          <div className="checkbox-group">
            {['Conventional','VA','FHA','Cash','Texas Veterans Land Program','Owner Financing','Other'].map(v => (
              <label key={v} className="checkbox-label">
                <input type="checkbox" checked={f.financing_types.includes(v)} onChange={() => toggleFinancing(v)} />{v}
              </label>
            ))}
          </div>
        </div>
        <div className="form-group"><label>Is this a Referral? *</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.referral===v} onChange={() => set('referral',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group full"><label>Any other items to note?</label><textarea value={f.notes} onChange={e => set('notes', e.target.value)} rows={3} placeholder="Special provisions, fees, etc." /></div>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button className="btn-primary" onClick={() => onSubmit(f)} disabled={submitting || !f.agent_name || !f.seller_name || !f.property_address || !f.list_price}>
          {submitting ? 'Submitting…' : 'Submit Listing Agreement'}
        </button>
      </div>
    </div>
  )
}

// ── Offer Form ──────────────────────────────────────────
function OfferForm({ onSubmit, onCancel, submitting }) {
  const [f, setF] = useState({
    listing_agent_name: '', listing_agent_email: '', buyer_agent_name: '', buyer_agent_email: '',
    buyer1_name: '', buyer1_email: '', buyer2_name: '', buyer2_email: '',
    buyer1_phone: '', buyer2_phone: '', property_address: '', in_mls: 'Yes', mls_number: '',
    sales_price: '', is_cash: 'No', finance_days: '', loan_term: '', interest_rate: '',
    money_down: '', option_fee: '', earnest: '', option_days: '', title_company: '',
    who_pays_title: 'Buyer', shortages_endorsement: 'No', shortages_payer: 'Buyer',
    survey: '6(C)(1) Seller to Deliver Existing Survey', survey_denial_payer: 'Buyer',
    home_warranty_credit: '', closing_date: '', possession: 'Closing / Funding',
    commission_pct: '', commission_payer: 'Listing Broker', referral: 'No', notes: ''
  })
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className="form-body">
      <div className="form-section-title">Agent Information</div>
      <div className="form-grid">
        <div className="form-group"><label>Listing Agent Name</label><input value={f.listing_agent_name} onChange={e => set('listing_agent_name', e.target.value)} /></div>
        <div className="form-group"><label>Listing Agent Email</label><input type="email" value={f.listing_agent_email} onChange={e => set('listing_agent_email', e.target.value)} /></div>
        <div className="form-group"><label>Buyer Agent Name *</label><input value={f.buyer_agent_name} onChange={e => set('buyer_agent_name', e.target.value)} /></div>
        <div className="form-group"><label>Buyer Agent Email *</label><input type="email" value={f.buyer_agent_email} onChange={e => set('buyer_agent_email', e.target.value)} /></div>
      </div>

      <div className="form-section-title">Buyer Information</div>
      <div className="form-grid">
        <div className="form-group"><label>Buyer 1 Name *</label><input value={f.buyer1_name} onChange={e => set('buyer1_name', e.target.value)} /></div>
        <div className="form-group"><label>Buyer 1 Email *</label><input type="email" value={f.buyer1_email} onChange={e => set('buyer1_email', e.target.value)} /></div>
        <div className="form-group"><label>Buyer 1 Cell Phone *</label><input value={f.buyer1_phone} onChange={e => set('buyer1_phone', e.target.value)} /></div>
        <div className="form-group"><label>Buyer 2 Name</label><input value={f.buyer2_name} onChange={e => set('buyer2_name', e.target.value)} /></div>
        <div className="form-group"><label>Buyer 2 Email</label><input type="email" value={f.buyer2_email} onChange={e => set('buyer2_email', e.target.value)} /></div>
        <div className="form-group"><label>Buyer 2 Cell Phone</label><input value={f.buyer2_phone} onChange={e => set('buyer2_phone', e.target.value)} /></div>
      </div>

      <div className="form-section-title">Property & Offer Details</div>
      <div className="form-grid">
        <div className="form-group full"><label>Property Address *</label><input value={f.property_address} onChange={e => set('property_address', e.target.value)} /></div>
        <div className="form-group"><label>In MLS? *</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.in_mls===v} onChange={() => set('in_mls',v)} />{v}</label>)}
          </div>
        </div>
        {f.in_mls === 'Yes' && <div className="form-group"><label>MLS #</label><input value={f.mls_number} onChange={e => set('mls_number', e.target.value)} /></div>}
        <div className="form-group"><label>Sales Price *</label><input value={f.sales_price} onChange={e => set('sales_price', e.target.value)} placeholder="$0,000,000" /></div>
        <div className="form-group"><label>Cash Deal? *</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.is_cash===v} onChange={() => set('is_cash',v)} />{v}</label>)}
          </div>
        </div>
        {f.is_cash === 'No' && <>
          <div className="form-group"><label>Days for Financing Approval *</label><input value={f.finance_days} onChange={e => set('finance_days', e.target.value)} /></div>
          <div className="form-group"><label>Loan Term *</label><input value={f.loan_term} onChange={e => set('loan_term', e.target.value)} placeholder="e.g. 30 yr" /></div>
          <div className="form-group"><label>Interest Rate *</label><input value={f.interest_rate} onChange={e => set('interest_rate', e.target.value)} placeholder="%" /></div>
          <div className="form-group"><label>Money Down *</label><input value={f.money_down} onChange={e => set('money_down', e.target.value)} placeholder="$ or %" /></div>
        </>}
        <div className="form-group"><label>Option $ *</label><input value={f.option_fee} onChange={e => set('option_fee', e.target.value)} /></div>
        <div className="form-group"><label>Earnest $ *</label><input value={f.earnest} onChange={e => set('earnest', e.target.value)} /></div>
        <div className="form-group"><label>Option Days *</label><input value={f.option_days} onChange={e => set('option_days', e.target.value)} /></div>
        <div className="form-group"><label>Closing Date *</label><input type="date" value={f.closing_date} onChange={e => set('closing_date', e.target.value)} /></div>
        <div className="form-group"><label>Possession *</label>
          <div className="radio-group">
            {['Closing / Funding','Temp Lease'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.possession===v} onChange={() => set('possession',v)} />{v}</label>)}
          </div>
        </div>
      </div>

      <div className="form-section-title">Title & Survey</div>
      <div className="form-grid">
        <div className="form-group"><label>Title Company *</label><input value={f.title_company} onChange={e => set('title_company', e.target.value)} placeholder="Default: MLS preferred" /></div>
        <div className="form-group"><label>Who pays for title? *</label>
          <div className="radio-group">
            {['Buyer','Seller','Both'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.who_pays_title===v} onChange={() => set('who_pays_title',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>"Shortages in Area" endorsement? *</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.shortages_endorsement===v} onChange={() => set('shortages_endorsement',v)} />{v}</label>)}
          </div>
        </div>
        {f.shortages_endorsement === 'Yes' && <div className="form-group"><label>Who pays for endorsement?</label>
          <div className="radio-group">
            {['Buyer','Seller'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.shortages_payer===v} onChange={() => set('shortages_payer',v)} />{v}</label>)}
          </div>
        </div>}
        <div className="form-group full"><label>Survey *</label>
          <div className="radio-group" style={{ flexDirection: 'column', gap: 6 }}>
            {['6(C)(1) Seller to Deliver Existing Survey','6(C)(2) Buyer to Obtain NEW Survey','6(C)(3) Seller to Obtain NEW Survey'].map(v => (
              <label key={v} className="radio-label"><input type="radio" checked={f.survey===v} onChange={() => set('survey',v)} />{v}</label>
            ))}
          </div>
        </div>
        <div className="form-group"><label>If title/lender denies survey, who pays? *</label>
          <div className="radio-group">
            {['Buyer','Seller'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.survey_denial_payer===v} onChange={() => set('survey_denial_payer',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>Home Warranty Credit from Seller $</label><input value={f.home_warranty_credit} onChange={e => set('home_warranty_credit', e.target.value)} /></div>
      </div>

      <div className="form-section-title">Commission</div>
      <div className="form-grid">
        <div className="form-group"><label>Commission % to collect *</label><input value={f.commission_pct} onChange={e => set('commission_pct', e.target.value)} placeholder="%" /></div>
        <div className="form-group"><label>Who pays buyer broker commission? *</label>
          <div className="radio-group">
            {['Listing Broker','Seller','Buyer'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.commission_payer===v} onChange={() => set('commission_payer',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group"><label>Is this a Referral? *</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.referral===v} onChange={() => set('referral',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group full"><label>Optional Notes</label><textarea value={f.notes} onChange={e => set('notes', e.target.value)} rows={3} /></div>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button className="btn-primary" onClick={() => onSubmit(f)} disabled={submitting || !f.buyer_agent_name || !f.buyer1_name || !f.property_address || !f.sales_price}>
          {submitting ? 'Submitting…' : 'Submit Offer'}
        </button>
      </div>
    </div>
  )
}

// ── Buyer Rep Form ──────────────────────────────────────────
function BuyerRepForm({ onSubmit, onCancel, submitting }) {
  const [f, setF] = useState({
    agent_name: '', agent_email: '', buyer_name: '', buyer_name_2: '',
    buyer_address: '', buyer_phone: '', buyer_phone_2: '', buyer_email: '',
    market_area: '', term_start: '', term_end: '', commission_pct: '',
    other_fees: '', protection_period: '', referral: 'No', notes: ''
  })
  const set = (k, v) => setF(p => ({ ...p, [k]: v }))

  return (
    <div className="form-body">
      <div className="form-section-title">Agent Information</div>
      <div className="form-grid">
        <div className="form-group"><label>Agent Name *</label><input value={f.agent_name} onChange={e => set('agent_name', e.target.value)} /></div>
        <div className="form-group"><label>Agent Email Address *</label><input type="email" value={f.agent_email} onChange={e => set('agent_email', e.target.value)} /></div>
      </div>

      <div className="form-section-title">Buyer Information</div>
      <div className="form-grid">
        <div className="form-group"><label>Buyer Client Name *</label><input value={f.buyer_name} onChange={e => set('buyer_name', e.target.value)} /></div>
        <div className="form-group"><label>Additional Buyer Client Name</label><input value={f.buyer_name_2} onChange={e => set('buyer_name_2', e.target.value)} /></div>
        <div className="form-group full"><label>Buyer Client Address *</label><input value={f.buyer_address} onChange={e => set('buyer_address', e.target.value)} /></div>
        <div className="form-group"><label>Buyer Client Phone *</label><input value={f.buyer_phone} onChange={e => set('buyer_phone', e.target.value)} /></div>
        <div className="form-group"><label>Buyer 2 Client Phone</label><input value={f.buyer_phone_2} onChange={e => set('buyer_phone_2', e.target.value)} /></div>
        <div className="form-group full"><label>Buyer Client Email *</label><input type="email" value={f.buyer_email} onChange={e => set('buyer_email', e.target.value)} /></div>
        <div className="form-group full"><label>Market Area Coverage *</label><input value={f.market_area} onChange={e => set('market_area', e.target.value)} placeholder="Default: North Texas" /></div>
      </div>

      <div className="form-section-title">Agreement Terms</div>
      <div className="form-grid">
        <div className="form-group"><label>Term Start Date *</label><input type="date" value={f.term_start} onChange={e => set('term_start', e.target.value)} /></div>
        <div className="form-group"><label>Term End Date *</label><input type="date" value={f.term_end} onChange={e => set('term_end', e.target.value)} /></div>
        <div className="form-group"><label>Commission Percentage *</label><input value={f.commission_pct} onChange={e => set('commission_pct', e.target.value)} placeholder="%" /></div>
        <div className="form-group"><label>Any other fees?</label><input value={f.other_fees} onChange={e => set('other_fees', e.target.value)} /></div>
        <div className="form-group"><label>Protection Period (# of days)</label><input value={f.protection_period} onChange={e => set('protection_period', e.target.value)} placeholder="Default: 90 days" /></div>
        <div className="form-group"><label>Is this a Referral? *</label>
          <div className="radio-group">
            {['Yes','No'].map(v => <label key={v} className="radio-label"><input type="radio" checked={f.referral===v} onChange={() => set('referral',v)} />{v}</label>)}
          </div>
        </div>
        <div className="form-group full"><label>Any other items to note?</label><textarea value={f.notes} onChange={e => set('notes', e.target.value)} rows={3} placeholder="Special provisions, etc." /></div>
      </div>

      <div className="form-actions">
        <button className="btn-secondary" onClick={onCancel}>Cancel</button>
        <button className="btn-primary" onClick={() => onSubmit(f)} disabled={submitting || !f.agent_name || !f.buyer_name || !f.buyer_email}>
          {submitting ? 'Submitting…' : 'Submit Buyer Rep Agreement'}
        </button>
      </div>
    </div>
  )
}

// ── Main Agent Dashboard ──────────────────────────────────────────
export default function AgentDashboard() {
  const [deals, setDeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [activeForm, setActiveForm] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [successMsg, setSuccessMsg] = useState('')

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

  async function submitDeal(formType, formData) {
    setSubmitting(true)
    const { data: { user } } = await supabase.auth.getUser()
    const address = formData.property_address || formData.buyer_address || 'New Deal'
    await supabase.from('ali_deals').insert({
      form_type: formType,
      form_data: formData,
      address,
      submitted_by: user?.email,
      status: 'New'
    })
    setActiveForm(null)
    setSuccessMsg(`✓ ${formType} submitted! Ginny will be in touch soon.`)
    setTimeout(() => setSuccessMsg(''), 5000)
    fetchDeals()
    setSubmitting(false)
  }

  async function signOut() {
    await supabase.auth.signOut()
  }

  const getAddress = (deal) => deal.address || '—'
  const getDate = (deal) => deal.form_data?.closing_date || deal.form_data?.term_end || '—'

  return (
    <div className="page">
      <header className="topbar">
        <div className="topbar-left">
          <div className="topbar-brand">
            <span className="topbar-agency">THE AGENCY</span>
            <span className="topbar-group">The Ali Vollmer Group</span>
          </div>
        </div>
        <div className="topbar-right">
          <span className="topbar-user">{user?.email}</span>
          <button className="btn-ghost" onClick={signOut}>Sign Out</button>
        </div>
      </header>

      <main className="main-content">
        {activeForm ? (
          <div className="form-container">
            <div className="form-header">
              <button className="back-link" onClick={() => setActiveForm(null)}>← Back to Deals</button>
              <h1 className="form-title">{activeForm}</h1>
              <p className="form-sub">Complete the form below and submit to your TC team.</p>
            </div>
            <div className="form-card">
              {activeForm === 'Listing Agreement' && <ListingForm onSubmit={d => submitDeal(activeForm, d)} onCancel={() => setActiveForm(null)} submitting={submitting} />}
              {activeForm === 'Offer' && <OfferForm onSubmit={d => submitDeal(activeForm, d)} onCancel={() => setActiveForm(null)} submitting={submitting} />}
              {activeForm === 'Buyer Rep Agreement' && <BuyerRepForm onSubmit={d => submitDeal(activeForm, d)} onCancel={() => setActiveForm(null)} submitting={submitting} />}
            </div>
          </div>
        ) : (
          <>
            <div className="page-header">
              <div>
                <div className="page-eyebrow">Transaction Center</div>
                <h1 className="page-title">My Deals</h1>
                <p className="page-subtitle">Submit a new deal or check the status of existing transactions</p>
              </div>
              <div className="submit-buttons">
                {FORM_TYPES.map(type => (
                  <button key={type} className="btn-submit" onClick={() => setActiveForm(type)}>
                    + {type}
                  </button>
                ))}
              </div>
            </div>

            {successMsg && <div className="success-banner">{successMsg}</div>}

            {loading ? (
              <div className="loading-state">Loading deals…</div>
            ) : deals.length === 0 ? (
              <div className="empty-deals">
                <div className="empty-icon">📋</div>
                <p>No deals yet — submit your first one above</p>
              </div>
            ) : (
              <div className="deals-table">
                <div className="table-header">
                  <span>Address / Client</span>
                  <span>Type</span>
                  <span>Date</span>
                  <span>Status</span>
                  <span>TC Notes</span>
                </div>
                {deals.map(deal => {
                  const colors = STATUS_COLORS[deal.status] || STATUS_COLORS['New']
                  return (
                    <div className="table-row agent-row" key={deal.id}>
                      <span className="deal-address-cell">{getAddress(deal)}</span>
                      <span className="deal-type-badge">{deal.form_type}</span>
                      <span>{getDate(deal)}</span>
                      <span>
                        <span className="status-badge" style={{ background: colors.bg, color: colors.color }}>
                          {deal.status}
                        </span>
                      </span>
                      <span className="tc-notes">{deal.tc_notes || '—'}</span>
                    </div>
                  )
                })}
              </div>
            )}
          </>
        )}
      </main>
    </div>
  )
}
