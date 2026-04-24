import { Sora, DM_Sans } from 'next/font/google'
import './globals.css'

const sora = Sora({
  subsets: ['latin'],
  variable: '--font-sora',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm',
  display: 'swap',
})

export const metadata = {
  title: 'Accredian Enterprise — Upskill Your Workforce at Scale',
  description:
    'Partner with IITs, IIMs & global universities to build future-ready enterprise teams with curated programs, live mentorship, and real-time analytics.',
  openGraph: {
    title: 'Accredian Enterprise',
    description: 'India\'s most trusted enterprise learning platform.',
    url: 'https://enterprise.accredian.com',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sora.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  )
}
