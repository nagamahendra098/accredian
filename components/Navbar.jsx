'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'

const NAV_LINKS = [
  { label: 'Platform', href: '#features' },
  { label: 'How It Works', href: '#how' },
  { label: 'Programs', href: '#programs' },
  { label: 'Stories', href: '#testimonials' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: scrolled
          ? 'rgba(10,22,40,0.98)'
          : 'rgba(10,22,40,0.97)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        transition: 'background 0.3s',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '0 2rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
        }}
      >
        {/* Logo */}
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div
            style={{
              width: 34, height: 34,
              background: 'var(--blue)',
              borderRadius: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                stroke="white" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <span style={{ fontFamily: 'Sora,sans-serif', fontSize: 16, fontWeight: 700, color: 'white' }}>
            Accredian <span style={{ color: 'var(--teal)' }}>Enterprise</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul style={{ listStyle: 'none', display: 'flex', gap: '2rem', alignItems: 'center' }}
          className="hidden md:flex">
          {NAV_LINKS.map(l => (
            <li key={l.label}>
              <a href={l.href}
                style={{ color: 'rgba(255,255,255,0.75)', textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact"
              style={{
                background: 'var(--blue)', color: 'white',
                padding: '8px 20px', borderRadius: 8,
                fontSize: 13, fontWeight: 600, textDecoration: 'none',
              }}>
              Get a Demo
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(o => !o)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}
          className="md:hidden"
          aria-label="Toggle menu"
        >
          {[0, 1, 2].map(i => (
            <span key={i} style={{ display: 'block', width: 22, height: 2, background: 'white', margin: '5px 0' }} />
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div style={{
          background: 'rgba(10,22,40,0.99)',
          padding: '1rem 2rem 1.5rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
        }}>
          {NAV_LINKS.map(l => (
            <a key={l.label} href={l.href}
              onClick={() => setOpen(false)}
              style={{
                display: 'block',
                color: 'rgba(255,255,255,0.8)',
                textDecoration: 'none',
                fontSize: 15,
                padding: '10px 0',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}>
              {l.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setOpen(false)}
            style={{
              display: 'inline-block', marginTop: 16,
              background: 'var(--blue)', color: 'white',
              padding: '10px 24px', borderRadius: 8, fontSize: 14, fontWeight: 600,
              textDecoration: 'none',
            }}>
            Get a Demo
          </a>
        </div>
      )}
    </nav>
  )
}
