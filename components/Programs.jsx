const PROGRAMS = [
  {
    tag: 'Data & AI',
    name: 'Data Science & AI/ML Foundations',
    duration: '6 months · Live + Async',
    cert: 'IIT Certified',
    size: '50–500 learners',
  },
  {
    tag: 'Leadership',
    name: 'Senior Management & CXO Program',
    duration: '4 months · Weekend batches',
    cert: 'IIM Certified',
    size: '10–100 learners',
  },
  {
    tag: 'Product',
    name: 'Product Management & Strategy',
    duration: '5 months · Cohort-based',
    cert: 'SP Jain Certified',
    size: '20–200 learners',
  },
  {
    tag: 'Finance',
    name: 'Finance, Fintech & Business Analytics',
    duration: '4 months · Hybrid',
    cert: 'XLRI Certified',
    size: 'Any team size',
  },
]

export default function Programs() {
  return (
    <section id="programs" style={{ padding: '80px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 48 }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--blue)', marginBottom: 12 }}>
            Program Catalog
          </p>
          <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'var(--navy)', letterSpacing: '-0.5px', lineHeight: 1.2 }}>
            Programs built for every<br />function & seniority
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 20,
        }}>
          {PROGRAMS.map(p => (
            <div key={p.name} className="prog-card" style={{
              border: '1px solid var(--border)',
              borderRadius: 16,
              overflow: 'hidden',
              transition: 'all 0.3s',
            }}>
              <div style={{ padding: 20, background: 'var(--grad)' }}>
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: '#00C9A7', marginBottom: 8 }}>
                  {p.tag}
                </div>
                <div style={{ fontFamily: 'Sora,sans-serif', fontSize: 15, fontWeight: 700, color: 'white', lineHeight: 1.3 }}>
                  {p.name}
                </div>
              </div>
              <div style={{ padding: 20 }}>
                {[p.duration, p.cert, p.size].map(m => (
                  <div key={m} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--muted)', marginBottom: 8 }}>
                    <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--blue)', flexShrink: 0, display: 'inline-block' }} />
                    {m}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .prog-card:hover {
          box-shadow: 0 8px 28px rgba(10,22,40,0.1);
          transform: translateY(-3px);
        }
      `}</style>
    </section>
  )
}
