import type { NextApiRequest, NextApiResponse } from 'next';

interface ContactBody {
  name: string;
  email: string;
  company?: string;
  role?: string;
  challenge?: string;
  phone?: string;
  service?: string;
  subject?: string;
  message?: string;
  type?: 'consultation' | 'contact';
}

interface ApiResponse {
  success: boolean;
  message: string;
  ticketId?: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(str: string): string {
  return str.replace(/<[^>]*>/g, '').trim().slice(0, 5000);
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<ApiResponse>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const body = req.body as ContactBody;

  // Validate required fields
  if (!body.name || !body.email) {
    return res.status(400).json({ success: false, message: 'Name and email are required' });
  }

  if (!isValidEmail(body.email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address' });
  }

  const sanitized = {
    name: sanitize(body.name),
    email: sanitize(body.email),
    company: body.company ? sanitize(body.company) : '',
    role: body.role ? sanitize(body.role) : '',
    service: body.service ? sanitize(body.service) : '',
    challenge: body.challenge ? sanitize(body.challenge) : '',
    phone: body.phone ? sanitize(body.phone) : '',
    subject: body.subject ? sanitize(body.subject) : '',
    message: body.message ? sanitize(body.message) : '',
    type: body.type || 'consultation',
  };

  const ticketId = `AX-${Date.now().toString(36).toUpperCase()}`;

  try {
    // ── Email via Resend (no package needed — plain fetch) ─────────────────
    if (process.env.RESEND_API_KEY) {
      const from = process.env.FROM_EMAIL || 'hello@arthavex.com';
      const to = process.env.INTERNAL_NOTIFICATION_EMAIL || 'team@arthavex.com';

      const internalHtml = `
        <h2>New ${sanitized.type === 'contact' ? 'Contact' : 'Consultation'} Request — ${ticketId}</h2>
        <table>
          <tr><td><b>Name:</b></td><td>${sanitized.name}</td></tr>
          <tr><td><b>Email:</b></td><td>${sanitized.email}</td></tr>
          <tr><td><b>Company:</b></td><td>${sanitized.company}</td></tr>
          <tr><td><b>Role:</b></td><td>${sanitized.role}</td></tr>
          <tr><td><b>Service:</b></td><td>${sanitized.service}</td></tr>
          <tr><td><b>Phone:</b></td><td>${sanitized.phone}</td></tr>
          <tr><td><b>Message:</b></td><td>${sanitized.challenge || sanitized.message}</td></tr>
        </table>
      `;

      const confirmationHtml = `
        <h2>Thanks for reaching out, ${sanitized.name}!</h2>
        <p>We've received your ${sanitized.type === 'contact' ? 'message' : 'consultation request'} (Ref: <b>${ticketId}</b>).</p>
        <p>Our team will respond within <b>2 business hours</b>.</p>
        <p>In the meantime, you can <a href="https://calendly.com/arthavex">schedule directly on our calendar</a>.</p>
        <br><p>— The ARTHAVEX Team</p>
        <p>hello@arthavex.com | arthavex.com</p>
      `;

      await Promise.all([
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ from, to, subject: `[${ticketId}] New ${sanitized.type} from ${sanitized.name} @ ${sanitized.company}`, html: internalHtml }),
        }),
        fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ from, to: sanitized.email, subject: `We received your request (${ticketId}) — ARTHAVEX Systems`, html: confirmationHtml }),
        }),
      ]);
    }

    // ── Option B: Forward to external API (e.g., HubSpot, Salesforce) ─────
    if (process.env.NEXT_PUBLIC_CONSULTATION_ENDPOINT && !process.env.SENDGRID_API_KEY) {
      const response = await fetch(process.env.NEXT_PUBLIC_CONSULTATION_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...sanitized, ticketId }),
      });
      if (!response.ok) throw new Error('External API failed');
    }

    // ── Development: log to console ────────────────────────────────────────
    if (process.env.NODE_ENV === 'development') {
      console.log('[ARTHAVEX Contact]', { ticketId, ...sanitized });
    }

    return res.status(200).json({
      success: true,
      message: "Thanks! We'll be in touch within 2 business hours.",
      ticketId,
    });

  } catch (error) {
    console.error('[ARTHAVEX Contact Error]', error);
    return res.status(500).json({
      success: false,
      message: 'Internal server error. Please email hello@arthavex.com directly.',
    });
  }
}
