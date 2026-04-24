'use client'
import { useState } from 'react'

const TEAM_SIZES = ['10–50 employees', '50–200 employees', '200–1000 employees', '1000+ employees']
const DOMAINS    = ['Data Science & AI/ML', 'Product Management', 'Leadership & Management', 'Finance & Fintech', 'Business Analytics', 'Custom Program']
const ROLES      = ['CHRO / HR Head', 'L&D Manager', 'CEO / Founder', 'VP / Director', 'Other']

const initial = {
  firstName: '', lastName: '', email: '', phone: '',
  company: '', teamSize: '', domain: '', role: '', message: '',
}

export default function LeadForm() {
  const [form, setForm]     = useState(initial)
  const [status, setStatus] = useState('idle')   // idle | loading | success | error
  const [errors, setErrors] = useState({})

  const set = (k) => (e) => setForm(p => ({ ...p, [k]: e.target.value }))

  const validate = () => {
    const e = {}
    if (!form.firstName.trim()) e.firstName = 'Required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required'
    if (!form.company.trim()) e.company = 'Required'
    return e
  }

  const handleSubmit = async () => {
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setErrors({})
    setStatus('loading')
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, submittedAt: new Date().toISOString() }),
      })
      if (!res.ok) throw new Error('Server error')
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const inp = (key) => ({
    border: `1.5px solid ${errors[key] ? '#E24B4A' : 'var(--border)'}`,
    borderRadius: 10, padding: '12px 14px',
    fontFamily: 'DM Sans, sans-serif', fontSize: 14,
    color: 'var(--text)', outline: 'none', width: '100%', background: 'white',
  })
  const lbl = { fontSize: 13, fontWeight: 600, color: 'var(--navy)', marginBottom: 8, display: 'block' }

  return (
    <section id="contact" style={{ padding: '80px 2rem', background: 'var(--off)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center', marginBottom: 48 }}>
        <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--blue)', marginBottom: 12 }}>
          Get Started
        </p>
        <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'var(--navy)', letterSpacing: '-0.5px', marginBottom: 16, lineHeight: 1.2 }}>
          Book a free enterprise demo
        </h2>
        <p style={{ fontSize: 17, color: 'var(--muted)', maxWidth: 520, margin: '0 auto', lineHeight: 1.7 }}>
          Tell us about your team. We'll design a custom learning roadmap within 48 hours.
        </p>
      </div>

      <div style={{
        maxWidth: 720, margin: '0 auto', background: 'white',
        borderRadius: 24, padding: 'clamp(28px,5vw,48px)',
        border: '1px solid var(--border)', boxShadow: '0 16px 48px rgba(10,22,40,0.08)',
      }}>
        {status === 'success' ? (
          <div style={{ textAlign: 'center', padding: '40px 20px' }}>
            <div style={{ fontSize: 48, marginBottom: 20 }}>✅</div>
            <h3 style={{ fontFamily: 'Sora,sans-serif', fontSize: 22, fontWeight: 700, color: 'var(--navy)', marginBottom: 12 }}>
              Request received!
            </h3>
            <p style={{ fontSize: 15, color: 'var(--muted)', lineHeight: 1.7 }}>
              Our enterprise team will reach out within 24 hours to schedule your personalised demo.
            </p>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20 }}>
              <div>
                <label style={lbl}>First Name *</label>
                <input style={inp('firstName')} value={form.firstName} onChange={set('firstName')} placeholder="Rahul" />
                {errors.firstName && <span style={{ fontSize: 12, color: '#E24B4A' }}>{errors.firstName}</span>}
              </div>
              <div>
                <label style={lbl}>Last Name</label>
                <input style={inp('lastName')} value={form.lastName} onChange={set('lastName')} placeholder="Sharma" />
              </div>
              <div>
                <label style={lbl}>Work Email *</label>
                <input type="email" style={inp('email')} value={form.email} onChange={set('email')} placeholder="rahul@company.com" />
                {errors.email && <span style={{ fontSize: 12, color: '#E24B4A' }}>{errors.email}</span>}
              </div>
              <div>
                <label style={lbl}>Phone Number</label>
                <input type="tel" style={inp('phone')} value={form.phone} onChange={set('phone')} placeholder="+91 98765 43210" />
              </div>
              <div>
                <label style={lbl}>Company Name *</label>
                <input style={inp('company')} value={form.company} onChange={set('company')} placeholder="Infosys, TCS, Flipkart…" />
                {errors.company && <span style={{ fontSize: 12, color: '#E24B4A' }}>{errors.company}</span>}
              </div>
              <div>
                <label style={lbl}>Team Size</label>
                <select style={inp('teamSize')} value={form.teamSize} onChange={set('teamSize')}>
                  <option value="">Select team size</option>
                  {TEAM_SIZES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label style={lbl}>Primary Domain</label>
                <select style={inp('domain')} value={form.domain} onChange={set('domain')}>
                  <option value="">Select domain</option>
                  {DOMAINS.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label style={lbl}>Your Role</label>
                <select style={inp('role')} value={form.role} onChange={set('role')}>
                  <option value="">Select role</option>
                  {ROLES.map(r => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div style={{ gridColumn: '1 / -1' }}>
                <label style={lbl}>What&apos;s your biggest L&amp;D challenge?</label>
                <textarea
                  style={{ ...inp('message'), resize: 'vertical', minHeight: 100 }}
                  value={form.message} onChange={set('message')}
                  placeholder="Tell us about your team's skill gaps, goals, or timeline…"
                />
              </div>
            </div>

            {status === 'error' && (
              <p style={{ fontSize: 13, color: '#E24B4A', marginTop: 12 }}>
                Something went wrong. Please try again.
              </p>
            )}

            <button
              onClick={handleSubmit}
              disabled={status === 'loading'}
              style={{
                width: '100%', border: 'none', borderRadius: 12, padding: 15,
                background: status === 'loading' ? '#93AEED' : 'var(--blue)',
                color: 'white', fontFamily: 'Sora, sans-serif', fontSize: 15, fontWeight: 600,
                cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                marginTop: 24, transition: 'all 0.2s',
              }}
            >
              {status === 'loading' ? 'Submitting…' : 'Request My Free Demo →'}
            </button>
            <p style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'center', marginTop: 14 }}>
              No spam. No commitment. Just a conversation about your team&apos;s growth.
            </p>
          </>
        )}
      </div>
    </section>
  )
}
