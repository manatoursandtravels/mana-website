import { NextResponse } from 'next/server';
import { processCustomerInbound } from '@/lib/whatsappAutomation';

/**
 * Official Meta WhatsApp Cloud API Webhook (24/7 Serverless on Vercel)
 * Free for customer-initiated service replies within 24 hours.
 *
 * Configure in Meta Developer Console:
 * - Callback URL: https://www.manatoursandtravels.com/api/whatsapp/webhook
 * - Verify Token: process.env.WHATSAPP_VERIFY_TOKEN
 */
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  const expectedToken = process.env.WHATSAPP_VERIFY_TOKEN || 'mana-travels-verify-2026';

  if (mode === 'subscribe' && token === expectedToken) {
    return new NextResponse(challenge || '', { status: 200 });
  }

  return NextResponse.json({ error: 'Verification failed' }, { status: 403 });
}

export async function POST(request) {
  try {
    const body = await request.json();
    const entries = Array.isArray(body?.entry) ? body.entry : [];

    const accessToken = process.env.WHATSAPP_CLOUD_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;

    for (const entry of entries) {
      const changes = Array.isArray(entry?.changes) ? entry.changes : [];
      for (const change of changes) {
        const value = change?.value;
        const messages = Array.isArray(value?.messages) ? value.messages : [];
        const contacts = Array.isArray(value?.contacts) ? value.contacts : [];

        for (const msg of messages) {
          if (msg.type !== 'text' || !msg.text?.body) continue;

          const fromPhone = msg.from;
          const contactName =
            contacts.find((c) => c.wa_id === fromPhone)?.profile?.name || 'Customer';
          const messageText = msg.text.body;

          const result = await processCustomerInbound({
            phone: `+${fromPhone}`,
            name: contactName,
            messageText,
          });

          if (result?.shouldReply && result?.replyText && accessToken && phoneNumberId) {
            await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${accessToken}`,
              },
              body: JSON.stringify({
                messaging_product: 'whatsapp',
                recipient_type: 'individual',
                to: fromPhone,
                type: 'text',
                text: { preview_url: false, body: result.replyText },
              }),
              signal: AbortSignal.timeout(8000),
            }).catch((err) => {
              console.error('[WA Cloud API Dispatch Error]:', err.message);
            });
          }
        }
      }
    }

    return NextResponse.json({ status: 'ok' });
  } catch (error) {
    console.error('[WA Cloud Webhook Error]:', error);
    return NextResponse.json({ status: 'error' }, { status: 500 });
  }
}
