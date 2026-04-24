const LINKS = {
  Platform: ['Dashboard', 'Analytics', 'Mentorship', 'Credentials'],
  Programs: ['Data Science', 'AI & ML', 'Product Mgmt', 'Leadership'],
  Company:  ['About Us', 'Careers', 'Blog', 'Contact'],
}

export default function Footer() {
  return (
    <footer style={{ background: 'var(--navy)', padding: '64px 2rem 32px' }}>
      <div style={{
        maxWidth: 1200,
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: 48,
        marginBottom: 48,
      }}>
        {/* Brand */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 34, height: 34, background: 'var(--blue)', borderRadius: 8,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <span style={{ fontFamily: 'Sora,sans-serif', fontSize: 16, fontWeight: 700, color: 'white' }}>
              Accredian <span style={{ color: '#00C9A7' }}>Enterprise</span>
            </span>
          </div>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginTop: 16, maxWidth: 260 }}>
            India's most trusted enterprise learning platform. Upskill teams with programs from IITs, IIMs & global universities.
          </p>
        </div>

        {/* Link columns */}
        {Object.entries(LINKS).map(([heading, items]) => (
          <div key={heading}>
            <h5 style={{
              fontFamily: 'Sora,sans-serif', fontSize: 13, fontWeight: 700,
              color: 'white', letterSpacing: '0.5px', marginBottom: 16,
            }}>
              {heading}
            </h5>
            <ul style={{ listStyle: 'none' }}>
              {items.map(item => (
                <li key={item} style={{ marginBottom: 10 }}>
                  <a href="#" style={{ fontSize: 13, color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.2s' }}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div style={{
        maxWidth: 1200, margin: '0 auto',
        paddingTop: 32,
        borderTop: '1px solid rgba(255,255,255,0.08)',
        display: 'flex', flexWrap: 'wrap',
        justifyContent: 'space-between', alignItems: 'center',
        gap: 12,
      }}>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
          © {new Date().getFullYear()} Accredian. All rights reserved.
        </p>
        <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>
          Privacy Policy · Terms of Service
        </p>
      </div>
    </footer>
  )
}
