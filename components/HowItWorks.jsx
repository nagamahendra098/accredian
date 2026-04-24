const STEPS = [
  {
    num: 1, active: true,
    title: 'Needs Assessment',
    desc: 'Our L&D experts audit your team\'s current skill gaps and align a program roadmap to your business goals.',
  },
  {
    num: 2, active: false,
    title: 'Custom Program Design',
    desc: 'We co-design the curriculum with your HR team and partner institutions — tailored to your industry and role profiles.',
  },
  {
    num: 3, active: false,
    title: 'Launch & Mentor Assignment',
    desc: 'Learners onboard into structured cohorts and get matched with industry mentors for 1:1 live sessions.',
  },
  {
    num: 4, active: false,
    title: 'Track ROI & Certify',
    desc: 'Real-time dashboards track completion, engagement, and business impact. Learners earn verifiable credentials.',
  },
]

const LEARNERS = [
  { name: 'Data Engineering Batch 3', pct: 88 },
  { name: 'AI/ML for Finance',        pct: 71 },
  { name: 'Product Leadership',       pct: 96 },
  { name: 'Senior Management',        pct: 63 },
]

export default function HowItWorks() {
  return (
    <section id="how" style={{ padding: '80px 2rem', background: 'var(--off)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--blue)', marginBottom: 12 }}>
          How It Works
        </p>
        <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'var(--navy)', letterSpacing: '-0.5px', marginBottom: 0, lineHeight: 1.2 }}>
          From onboarding to ROI<br />in 4 simple steps
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: 64,
          alignItems: 'center',
          marginTop: 56,
        }}>
          {/* Steps */}
          <div>
            {STEPS.map((s, i) => (
              <div key={s.num} style={{
                display: 'flex',
                gap: 20,
                padding: '24px 0',
                borderBottom: i < STEPS.length - 1 ? '1px solid var(--border)' : 'none',
              }}>
                <div style={{
                  width: 40, height: 40,
                  borderRadius: '50%',
                  background: s.active ? 'var(--blue)' : 'var(--navy)',
                  color: 'white',
                  fontFamily: 'Sora, sans-serif',
                  fontSize: 14, fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  {s.num}
                </div>
                <div>
                  <h4 style={{ fontSize: 15, fontWeight: 700, color: 'var(--navy)', marginBottom: 6 }}>
                    {s.title}
                  </h4>
                  <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.6 }}>
                    {s.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Dashboard visual */}
          <div style={{
            background: 'var(--grad)',
            borderRadius: 24,
            padding: 40,
            position: 'relative',
            overflow: 'hidden',
          }}>
            <div style={{
              background: 'rgba(255,255,255,0.08)',
              borderRadius: 16, padding: 20,
              border: '1px solid rgba(255,255,255,0.12)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <span style={{ fontFamily: 'Sora,sans-serif', fontSize: 14, fontWeight: 600, color: 'white' }}>
                  Learning Command Center
                </span>
                <span style={{
                  background: 'rgba(0,201,167,0.2)', color: '#00C9A7',
                  fontSize: 11, fontWeight: 600, padding: '4px 10px', borderRadius: 100,
                }}>
                  Live
                </span>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 20 }}>
                {[['312', 'Active Learners'], ['94%', 'On Track'], ['18', 'Programs']].map(([v, l]) => (
                  <div key={l} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: 10, padding: 12, textAlign: 'center' }}>
                    <strong style={{ display: 'block', fontFamily: 'Sora,sans-serif', fontSize: 22, fontWeight: 700, color: 'white' }}>{v}</strong>
                    <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{l}</span>
                  </div>
                ))}
              </div>

              {LEARNERS.map(l => (
                <div key={l.name} style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  background: 'rgba(255,255,255,0.05)', borderRadius: 8,
                  padding: '10px 14px', marginBottom: 8,
                }}>
                  <span style={{ fontSize: 12, color: 'white', fontWeight: 500 }}>{l.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: 120 }}>
                    <div style={{ flex: 1, height: 4, background: 'rgba(255,255,255,0.1)', borderRadius: 100, overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${l.pct}%`, background: '#00C9A7', borderRadius: 100 }} />
                    </div>
                    <span style={{ fontSize: 11, color: 'rgba(255,255,255,0.6)', minWidth: 30, textAlign: 'right' }}>{l.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
