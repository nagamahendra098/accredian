const TESTIMONIALS = [
  {
    quote: 'Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team\'s velocity improved by 40%. The ROI is undeniable.',
    name: 'Rajesh Kumar',
    role: 'CHRO · Infosys BPM',
    initials: 'RK',
    color: '#1A5FFF',
  },
  {
    quote: 'The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers now lead ML projects independently.',
    name: 'Priya Mehta',
    role: 'VP Engineering · Juspay',
    initials: 'PM',
    color: '#00C9A7',
  },
  {
    quote: 'We onboarded 300 managers across three geographies simultaneously. The enterprise dashboard made tracking trivially easy. Completion rates hit 96% — unprecedented for us.',
    name: 'Anika Sharma',
    role: 'Head L&D · Razorpay',
    initials: 'AS',
    color: '#8B5CF6',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" style={{ padding: '80px 2rem', background: 'var(--navy)' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', textAlign: 'center' }}>
        <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: '#00C9A7', marginBottom: 12 }}>
          Customer Stories
        </p>
        <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'white', letterSpacing: '-0.5px' }}>
          Trusted by L&amp;D leaders<br />across India
        </h2>
      </div>

      <div style={{
        maxWidth: 1200,
        margin: '56px auto 0',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: 24,
      }}>
        {TESTIMONIALS.map(t => (
          <div key={t.name} style={{
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 20,
            padding: 28,
          }}>
            <div style={{ color: '#FCD34D', fontSize: 14, marginBottom: 16 }}>★★★★★</div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.75)', lineHeight: 1.75, marginBottom: 24, fontStyle: 'italic' }}>
              &ldquo;{t.quote}&rdquo;
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: t.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: 'Sora,sans-serif', fontSize: 13, fontWeight: 700, color: 'white',
                flexShrink: 0,
              }}>
                {t.initials}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'white' }}>{t.name}</div>
                <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)' }}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
