const FEATURES = [
  {
    icon: '🎓',
    color: '#DBEAFE',
    title: 'IIT & IIM Certified Programs',
    desc: 'Co-designed with India\'s premier institutions. Every course is rigorously structured for real-world applicability and recognized globally.',
  },
  {
    icon: '📈',
    color: '#CCFBF1',
    title: 'Real-Time Analytics',
    desc: 'Live dashboards on learner progress, engagement metrics, and ROI reporting — all in one command center with exportable reports.',
  },
  {
    icon: '🧑‍💼',
    color: '#EDE9FE',
    title: '1:1 Live Mentorship',
    desc: '500+ industry practitioners across AI/ML, Data Science, Product, and Leadership for personalised guidance every step of the way.',
  },
  {
    icon: '🤝',
    color: '#FEF3C7',
    title: 'Cohort-Based Learning',
    desc: 'Structured cohorts foster collaboration and accountability — driving completion rates above 94% across enterprise deployments.',
  },
  {
    icon: '⚙️',
    color: '#FCE7F3',
    title: 'Custom Curriculum Design',
    desc: 'Tailor programs to your org\'s skill gaps, industry context, and strategic goals. No one-size-fits-all. Built for your roadmap.',
  },
  {
    icon: '🤖',
    color: '#DCFCE7',
    title: 'Adaptive Learning Engine',
    desc: 'AI-powered engine surfaces the right content at the right time — maximising engagement and retention across every learner profile.',
  },
]

export default function Features() {
  return (
    <section id="features" style={{ padding: '80px 2rem' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ textAlign: 'center' }}>
          <p style={{ fontSize: 12, fontWeight: 700, letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--blue)', marginBottom: 12 }}>
            Platform Capabilities
          </p>
          <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.6rem)', fontWeight: 700, color: 'var(--navy)', letterSpacing: '-0.5px', marginBottom: 16, lineHeight: 1.2 }}>
            Everything you need to run<br />world-class learning at scale
          </h2>
          <p style={{ fontSize: 17, color: 'var(--muted)', maxWidth: 580, margin: '0 auto', lineHeight: 1.7 }}>
            From curriculum design to completion analytics — one operating system for your L&amp;D team.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: 24,
          marginTop: 56,
        }}>
          {FEATURES.map(f => (
            <div key={f.title} className="feat-card" style={{
              background: 'var(--off)',
              borderRadius: 16,
              padding: 28,
              border: '1px solid var(--border)',
              transition: 'all 0.3s',
            }}>
              <div style={{
                width: 52, height: 52,
                borderRadius: 14,
                background: f.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22,
                marginBottom: 20,
              }}>
                {f.icon}
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--navy)', marginBottom: 10, letterSpacing: '-0.2px' }}>
                {f.title}
              </h3>
              <p style={{ fontSize: 14, color: 'var(--muted)', lineHeight: 1.65 }}>
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .feat-card:hover {
          background: white !important;
          box-shadow: 0 8px 32px rgba(26,95,255,0.1);
          border-color: var(--blue2) !important;
          transform: translateY(-4px);
        }
      `}</style>
    </section>
  )
}
