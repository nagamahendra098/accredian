/**
 * POST /api/leads
 * Receives lead form submissions, validates, and stores them.
 *
 * In production you would replace the in-memory store with:
 *   - a database (e.g. Prisma + PostgreSQL / Supabase)
 *   - a CRM webhook (HubSpot, Salesforce, etc.)
 *   - an email notification (Resend, Nodemailer)
 *
 * AI assistance note: Claude generated the initial route structure and
 * validation logic. The field schema, error messages, and storage
 * strategy were manually reviewed and adjusted.
 */

// In-memory mock store (resets on cold start — replace with DB in production)
const leads = []

export async function POST(request) {
  try {
    const body = await request.json()

    // --- Validation ---
    const { firstName, email, company } = body

    if (!firstName || typeof firstName !== 'string' || !firstName.trim()) {
      return Response.json(
        { success: false, error: 'firstName is required' },
        { status: 400 }
      )
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json(
        { success: false, error: 'A valid email is required' },
        { status: 400 }
      )
    }

    if (!company || typeof company !== 'string' || !company.trim()) {
      return Response.json(
        { success: false, error: 'company is required' },
        { status: 400 }
      )
    }

    // --- Sanitise & store ---
    const lead = {
      id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      firstName: firstName.trim(),
      lastName: (body.lastName || '').trim(),
      email: email.toLowerCase().trim(),
      phone: (body.phone || '').trim(),
      company: company.trim(),
      teamSize: body.teamSize || '',
      domain: body.domain || '',
      role: body.role || '',
      message: (body.message || '').trim(),
      submittedAt: body.submittedAt || new Date().toISOString(),
      createdAt: new Date().toISOString(),
    }

    leads.push(lead)

    // Log to server console (visible in Vercel function logs)
    console.log('[Lead captured]', JSON.stringify(lead, null, 2))

    return Response.json(
      {
        success: true,
        message: 'Lead captured successfully',
        leadId: lead.id,
      },
      { status: 201 }
    )
  } catch (err) {
    console.error('[Lead API error]', err)
    return Response.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}

/**
 * GET /api/leads
 * Returns all captured leads (mock only — protect this in production!)
 */
export async function GET() {
  return Response.json({ success: true, count: leads.length, leads })
}
