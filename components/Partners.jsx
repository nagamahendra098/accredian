const PARTNERS = [
  'IIT Kanpur', 'IIT Guwahati', 'IIM Lucknow',
  'IIM Visakhapatnam', 'IIM Trichy', 'XLRI Jamshedpur', 'SP Jain',
]

export default function Partners() {
  return (
    <div style={{ background: 'var(--off)', padding: '64px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--blue)', marginBottom: 12 }}>
          Academic Partners
        </p>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--navy)', marginBottom: 40 }}>
          Credentials from India's most trusted institutions
        </h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 16 }}>
          {PARTNERS.map(p => (
            <div key={p} style={{
              background: 'white',
              border: '1px solid var(--border)',
              borderRadius: 100,
              padding: '10px 24px',
              fontFamily: 'Sora, sans-serif',
              fontSize: 13,
              fontWeight: 700,
              color: 'var(--navy)',
            }}>
              {p}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
