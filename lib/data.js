/**
 * lib/data.js
 * Centralised mock data used by section components.
 * In production, replace with API calls or CMS queries.
 *
 * AI NOTE: Data structure designed by Claude; values sourced manually from
 * the reference site (enterprise.accredian.com) and public Accredian content.
 */

export const STATS = [
  { value: '50K+', label: 'Learners Upskilled' },
  { value: '200+', label: 'Enterprise Clients' },
  { value: '94%',  label: 'Completion Rate' },
  { value: '40%',  label: 'Avg Productivity Gain' },
]

export const FEATURES = [
  {
    icon: '🎓',
    bg: '#DBEAFE',
    title: 'IIT & IIM Certified Programs',
    desc: "Co-designed with India's premier institutions. Every course is rigorously structured for real-world applicability.",
  },
  {
    icon: '📈',
    bg: '#CCFBF1',
    title: 'Real-Time Analytics',
    desc: 'Live dashboards on learner progress, engagement metrics, and ROI reporting — all in one command center.',
  },
  {
    icon: '🧑‍💼',
    bg: '#EDE9FE',
    title: '1:1 Live Mentorship',
    desc: '500+ industry practitioners across AI/ML, Data Science, Product, and Leadership.',
  },
  {
    icon: '🤝',
    bg: '#FEF3C7',
    title: 'Cohort-Based Learning',
    desc: 'Structured cohorts drive completion rates above 94% across enterprise deployments.',
  },
  {
    icon: '⚙️',
    bg: '#FCE7F3',
    title: 'Custom Curriculum Design',
    desc: "Tailor programs to your org's skill gaps, industry context, and strategic goals.",
  },
  {
    icon: '🤖',
    bg: '#DCFCE7',
    title: 'Adaptive Learning Engine',
    desc: 'AI-powered engine surfaces the right content at the right time for every learner.',
  },
]

export const HOW_STEPS = [
  {
    num: 1,
    title: 'Needs Assessment',
    desc: "Our L&D experts audit your team's skill gaps and align a program roadmap to your business goals.",
  },
  {
    num: 2,
    title: 'Custom Program Design',
    desc: 'We co-design the curriculum with your HR team and partner institutions.',
  },
  {
    num: 3,
    title: 'Launch & Mentor Assignment',
    desc: 'Learners onboard into structured cohorts and get matched with industry mentors.',
  },
  {
    num: 4,
    title: 'Track ROI & Certify',
    desc: 'Real-time dashboards track completion and impact. Learners earn verifiable credentials.',
  },
]

export const PROGRAMS = [
  { tag: 'Data & AI',   name: 'Data Science & AI/ML Foundations',      duration: '6 months · Live + Async',    cert: 'IIT Certified',  size: '50–500 learners' },
  { tag: 'Leadership',  name: 'Senior Management & CXO Program',        duration: '4 months · Weekend batches',  cert: 'IIM Certified',  size: '10–100 learners' },
  { tag: 'Product',     name: 'Product Management & Strategy',          duration: '5 months · Cohort-based',    cert: 'SP Jain Certified', size: '20–200 learners' },
  { tag: 'Finance',     name: 'Finance, Fintech & Business Analytics',  duration: '4 months · Hybrid',          cert: 'XLRI Certified', size: 'Any team size' },
]

export const PARTNERS = [
  'IIT Kanpur', 'IIT Guwahati', 'IIM Lucknow',
  'IIM Visakhapatnam', 'IIM Trichy', 'XLRI Jamshedpur', 'SP Jain',
]

export const TESTIMONIALS = [
  {
    quote: "Accredian Enterprise transformed how we think about talent development. Within 6 months, our data engineering team's velocity improved by 40%.",
    name: 'Rajesh Kumar',  role: 'CHRO · Infosys BPM',  initials: 'RK', color: '#1A5FFF',
  },
  {
    quote: 'The combination of IIT-quality curriculum and live mentorship is unlike anything else in the market. Our engineers now lead ML projects independently.',
    name: 'Priya Mehta',   role: 'VP Engineering · Juspay',  initials: 'PM', color: '#00C9A7',
  },
  {
    quote: 'We onboarded 300 managers across three geographies simultaneously. Completion rates hit 96% — unprecedented for us.',
    name: 'Anika Sharma',  role: 'Head L&D · Razorpay',  initials: 'AS', color: '#8B5CF6',
  },
]
