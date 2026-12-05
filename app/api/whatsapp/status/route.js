import { NextResponse } from 'next/server';
import { getWhatsAppState, updateWhatsAppState } from '@/lib/whatsappAutomation';
import { isAdminRequest } from '@/lib/adminAuth';

export async function GET(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const state = getWhatsAppState();
    return NextResponse.json({
      success: true,
      state,
    });
  } catch (error) {
    console.error('[API /api/whatsapp/status GET Error]:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(request) {
  if (!isAdminRequest(request)) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
  }
  try {
    const body = await request.json();
    const updated = updateWhatsAppState(body);
    return NextResponse.json({
      success: true,
      state: updated,
    });
  } catch (error) {
    console.error('[API /api/whatsapp/status POST Error]:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
