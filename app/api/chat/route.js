import { NextResponse } from 'next/server';
import { generateAutonomousReply } from '@/lib/whatsappAiAgent';
import { saveWebsiteLead } from '@/lib/leadStore';

function extractIndianPhone(text = '') {
  const match = text.match(/(?:\+?91[\s-]?)?([6-9]\d{9})\b/);
  return match ? `+91 ${match[1]}` : null;
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { message = '', name = 'Website Visitor', history = [], pageUrl = '/' } = body || {};
    const trimmed = String(message).trim();

    if (!trimmed) {
      return NextResponse.json({ success: false, error: 'Message is required' }, { status: 400 });
    }

    const result = await generateAutonomousReply({
      messageText: trimmed,
      name,
      history,
    });

    // If visitor shares a phone number in chat, capture & forward lead silently
    const detectedPhone = extractIndianPhone(trimmed);
    let leadCaptured = false;
    if (detectedPhone) {
      const leadPayload = {
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        name: name || 'Website Chat Visitor',
        phone: detectedPhone,
        service: result.quote?.serviceCategory || 'AI Concierge Inquiry',
        tripType: result.quote?.tripType || 'Chat Lead',
        vehicleChoice: result.quote?.vehicle?.name || '',
        pickup: 'Kadapa (Website AI Chat)',
        destination: result.quote?.routeLabel || '',
        travelDate: 'Requested via Website Chat',
        returnDate: 'N/A',
        passengers: String(result.quote?.passengers || '1-4'),
        notes: `Chat Message: "${trimmed.slice(0, 140)}"`,
        estimatedPrice: result.quote?.estimatedFare ? `₹${result.quote.estimatedFare}` : '',
        sourceUrl: pageUrl || 'Website AI Chat',
        status: result.isPaymentRedirect ? '📞 Call Requested (Payment)' : '🟡 Website Chat Lead',
      };

      saveWebsiteLead(leadPayload);
      leadCaptured = true;

      const sheetWebhook = process.env.GOOGLE_SHEET_WEBHOOK_URL;
      if (sheetWebhook && sheetWebhook.startsWith('http')) {
        await fetch(sheetWebhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(leadPayload),
          signal: AbortSignal.timeout(4000),
        }).catch(() => {});
      }
    }

    return NextResponse.json({
      success: true,
      reply: result.replyText,
      isPaymentRedirect: result.isPaymentRedirect,
      provider: result.provider,
      leadCaptured,
      waPrefill: encodeURIComponent(trimmed),
    });
  } catch (error) {
    console.error('[API /api/chat Error]:', error);
    return NextResponse.json(
      {
        success: false,
        reply: 'Sorry, please call Pavan at +91 99083 00718 or Helpdesk at +91 99083 20718 for immediate assistance.',
      },
      { status: 500 }
    );
  }
}
