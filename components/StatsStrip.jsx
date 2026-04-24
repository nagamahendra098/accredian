const STATS = [
  { value: '50K+', label: 'Learners Upskilled' },
  { value: '200+', label: 'Enterprise Clients' },
  { value: '94%',  label: 'Completion Rate' },
  { value: '40%',  label: 'Avg Productivity Gain' },
]

export default function StatsStrip() {
  return (
    <div style={{ background: 'var(--navy)', padding: '56px 2rem' }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      }}>
        {STATS.map((s, i) => (
          <div key={s.label} style={{
            textAlign: 'center',
            padding: '32px 20px',
            borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.1)' : 'none',
          }}>
            <strong style={{
              display: 'block',
              fontFamily: 'Sora, sans-serif',
              fontSize: 42,
              fontWeight: 700,
              color: 'white',
              letterSpacing: '-1px',
            }}>
              {s.value}
            </strong>
            <span style={{ fontSize: 14, color: 'rgba(255,255,255,0.55)', marginTop: 6, display: 'block' }}>
              {s.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
