import type { NextApiRequest, NextApiResponse } from 'next';

interface BookingBody {
  name: string;
  email: string;
  preferredDate: string;
  preferredTime: string;
  topic: string;
  company?: string;
  timezone?: string;
}

interface BookingResponse {
  success: boolean;
  bookingId?: string;
  confirmationUrl?: string;
  message: string;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidDate(dateStr: string): boolean {
  const d = new Date(dateStr);
  return !isNaN(d.getTime()) && d > new Date();
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<BookingResponse>
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ success: false, message: 'Method not allowed' });
  }

  const body = req.body as BookingBody;

  // Validate
  if (!body.name || !body.email || !body.preferredDate || !body.preferredTime || !body.topic) {
    return res.status(400).json({
      success: false,
      message: 'Missing required fields: name, email, preferredDate, preferredTime, topic',
    });
  }

  if (!isValidEmail(body.email)) {
    return res.status(400).json({ success: false, message: 'Invalid email address' });
  }

  if (!isValidDate(body.preferredDate)) {
    return res.status(400).json({ success: false, message: 'Preferred date must be in the future' });
  }

  const bookingId = `AXBOOK-${Date.now().toString(36).toUpperCase()}`;
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_URL || 'https://calendly.com/arthavex';

  try {
    // ── Option A: Calendly API v2 ─────────────────────────────────────────
    if (process.env.CALENDLY_API_KEY) {
      const response = await fetch('https://api.calendly.com/scheduling_links', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.CALENDLY_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          max_event_count: 1,
          owner: process.env.CALENDLY_EVENT_TYPE_URI,
          owner_type: 'EventType',
        }),
      });

      if (response.ok) {
        const data = await response.json() as { resource: { booking_url: string } };
        const confirmationUrl = data.resource?.booking_url || calendlyUrl;

        return res.status(200).json({
          success: true,
          bookingId,
          confirmationUrl,
          message: 'Booking confirmed! Check your email for the calendar invite.',
        });
      }
    }

    // ── Option B: Supabase / Firebase ─────────────────────────────────────
    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabaseResponse = await fetch(
        `${process.env.SUPABASE_URL}/rest/v1/consultation_bookings`,
        {
          method: 'POST',
          headers: {
            apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
            Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
            'Content-Type': 'application/json',
            Prefer: 'return=minimal',
          },
          body: JSON.stringify({
            booking_id: bookingId,
            name: body.name,
            email: body.email,
            company: body.company || null,
            preferred_date: body.preferredDate,
            preferred_time: body.preferredTime,
            topic: body.topic,
            timezone: body.timezone || 'UTC',
            status: 'pending',
            created_at: new Date().toISOString(),
          }),
        }
      );

      if (!supabaseResponse.ok) {
        throw new Error('Database insert failed');
      }
    }

    // ── Notification email via Resend (plain fetch, no package needed) ──────
    if (process.env.RESEND_API_KEY) {
      await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: process.env.FROM_EMAIL || 'hello@arthavex.com',
          to: process.env.INTERNAL_NOTIFICATION_EMAIL || 'team@arthavex.com',
          subject: `[${bookingId}] Consultation Booking: ${body.name} @ ${body.preferredDate} ${body.preferredTime}`,
          html: `
            <h2>New Consultation Booking — ${bookingId}</h2>
            <p><b>Name:</b> ${body.name}</p>
            <p><b>Email:</b> ${body.email}</p>
            <p><b>Company:</b> ${body.company || 'Not provided'}</p>
            <p><b>Date:</b> ${body.preferredDate}</p>
            <p><b>Time:</b> ${body.preferredTime} (${body.timezone || 'UTC'})</p>
            <p><b>Topic:</b> ${body.topic}</p>
          `,
        }),
      });
    }

    // Development fallback
    if (process.env.NODE_ENV === 'development') {
      console.log('[ARTHAVEX Booking]', { bookingId, ...body });
    }

    return res.status(200).json({
      success: true,
      bookingId,
      confirmationUrl: calendlyUrl,
      message: "Booking request received! We'll confirm within 2 business hours.",
    });

  } catch (error) {
    console.error('[ARTHAVEX Booking Error]', error);
    return res.status(500).json({
      success: false,
      message: 'Booking failed. Please schedule directly at calendly.com/arthavex',
    });
  }
}
