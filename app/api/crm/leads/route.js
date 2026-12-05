import { NextResponse } from 'next/server';
import { isAdminRequest } from '@/lib/adminAuth';
import { loadWebsiteLeads } from '@/lib/leadStore';
import { getWhatsAppLeads } from '@/lib/whatsappAutomation';

function mapFallbackLeads() {
  const webLeads = loadWebsiteLeads().map((l) => ({
    id: l.id,
    timestamp: l.timestamp || l.createdAt || 'Recent',
    name: l.name || 'Website Guest',
    phone: l.phone || '',
    service: l.service || 'General Booking',
    tripType: l.tripType || 'Standard',
    pickup: l.pickup || 'Kadapa',
    destination: l.destination || '',
    travelDate: l.travelDate || 'Flexible',
    returnDate: l.returnDate || 'N/A',
    passengers: l.passengers || '1',
    notes: l.notes || '',
    source: l.sourceUrl || 'Website Form',
    status: l.status || '🟡 New Lead',
  }));

  const waLeads = getWhatsAppLeads().map((w) => ({
    id: w.id,
    timestamp: w.createdTime || w.lastUpdated || 'Recent',
    name: w.name || 'WhatsApp Guest',
    phone: w.phone || '',
    service: w.category || 'WhatsApp Inquiry',
    tripType: w.vehicle || 'Standard',
    pickup: 'Kadapa',
    destination: w.route || '',
    travelDate: 'As per Chat',
    returnDate: 'N/A',
    passengers: '-',
    notes: w.notes || '',
    source: 'WhatsApp AI CRM',
    status: w.status || 'Quote Sent',
  }));

  return [...webLeads, ...waLeads];
}

export async function GET(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  const sheetId = searchParams.get('sheetId') || '1aW5a8lSGzkHli_ldxusS-R017-toWu7sCKAuLimFKF';
  const fallbackLeads = mapFallbackLeads();

  try {
    // 1. If we have the Webhook URL, fetch live data securely from Google Apps Script
    if (webhookUrl && webhookUrl.startsWith('http')) {
      try {
        const res = await fetch(webhookUrl, {
          method: 'GET',
          next: { revalidate: 0 },
        });
        const data = await res.json();
        if (data && data.success && Array.isArray(data.leads) && data.leads.length > 0) {
          return NextResponse.json({
            success: true,
            total: data.leads.length + fallbackLeads.length,
            leads: [...fallbackLeads, ...data.leads],
          });
        }
      } catch (webhookErr) {
        console.warn('Webhook GET error, falling back to GViz:', webhookErr.message);
      }
    }

    // 2. Fallback: Query Google Visualization JSON feed if sheet is published
    const gvizUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:json`;
    const res = await fetch(gvizUrl, { next: { revalidate: 0 } });
    if (res.ok) {
      const text = await res.text();
      const jsonStart = text.indexOf('{');
      const jsonEnd = text.lastIndexOf('}');
      if (jsonStart !== -1 && jsonEnd !== -1) {
        const jsonString = text.substring(jsonStart, jsonEnd + 1);
        const data = JSON.parse(jsonString);

        if (data.table && data.table.rows) {
          const parsedLeads = data.table.rows
            .map((r, rIdx) => {
              const cells = (r.c || []).map((cell) => (cell ? cell.v || cell.f || '' : ''));
              return {
                id: `gs-${rIdx + 1}`,
                timestamp: cells[0] ? String(cells[0]) : '',
                name: cells[1] ? String(cells[1]) : '',
                phone: cells[2] ? String(cells[2]) : '',
                service: cells[3] ? String(cells[3]) : '',
                tripType: cells[4] ? String(cells[4]) : '',
                pickup: cells[5] ? String(cells[5]) : '',
                destination: cells[6] ? String(cells[6]) : '',
                travelDate: cells[7] ? String(cells[7]) : '',
                returnDate: cells[8] ? String(cells[8]) : '',
                passengers: cells[9] ? String(cells[9]) : '',
                notes: cells[10] ? String(cells[10]) : '',
                source: cells[11] ? String(cells[11]) : '',
                status: cells[12] ? String(cells[12]) : 'New Lead',
              };
            })
            .filter((lead) => lead.name || lead.phone || lead.service);

          const merged = [...fallbackLeads, ...parsedLeads];
          return NextResponse.json({
            success: true,
            total: merged.length,
            leads: merged,
          });
        }
      }
    }

    return NextResponse.json({
      success: true,
      total: fallbackLeads.length,
      leads: fallbackLeads,
      source: 'local-and-whatsapp-store',
    });
  } catch (error) {
    console.error('CRM Leads API Error:', error);
    return NextResponse.json({
      success: true,
      total: fallbackLeads.length,
      leads: fallbackLeads,
    });
  }
}
