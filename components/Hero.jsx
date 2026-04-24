import styles from './Hero.module.css'

const PROGRESS = [
  { label: 'Data Science Track', pct: 87, color: '#1A5FFF' },
  { label: 'AI/ML Program', pct: 73, color: '#00C9A7' },
  { label: 'Product Management', pct: 91, color: '#8B5CF6' },
]

const MINI_STATS = [
  { value: '94%', label: 'Completion' },
  { value: '500+', label: 'Mentors' },
  { value: '40%', label: 'Productivity ↑' },
]

export default function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.inner}>
        {/* Left copy */}
        <div className={styles.left}>
          <div className={styles.badge}>India's #1 Enterprise Learning OS</div>

          <h1 className={styles.headline}>
            Upskill Your Workforce<br />at <span>Scale</span>
          </h1>

          <p className={styles.sub}>
            Partner with IITs, IIMs &amp; global universities to build future-ready teams — with live
            mentorship, real-time analytics, and measurable ROI.
          </p>

          <div className={styles.btns}>
            <a href="#contact" className={styles.btnPrimary}>Request a Demo</a>
            <a href="#how" className={styles.btnOutline}>See How It Works</a>
          </div>
        </div>

        {/* Right card */}
        <div className={styles.right}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.cardIcon}>📊</div>
              <div>
                <div className={styles.cardTitle}>Enterprise Dashboard</div>
                <div className={styles.cardSub}>Live analytics · Q4 2024</div>
              </div>
            </div>

            <div className={styles.progList}>
              {PROGRESS.map(p => (
                <div key={p.label} className={styles.progItem}>
                  <div className={styles.progLabel}>
                    <span>{p.label}</span>
                    <span>{p.pct}%</span>
                  </div>
                  <div className={styles.progBar}>
                    <div
                      className={styles.progFill}
                      style={{ width: `${p.pct}%`, background: p.color }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.statRow}>
              {MINI_STATS.map(s => (
                <div key={s.label} className={styles.miniStat}>
                  <strong>{s.value}</strong>
                  <span>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
