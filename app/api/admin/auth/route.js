import { NextResponse } from 'next/server';
import {
  ADMIN_COOKIE_NAME,
  ADMIN_COOKIE_OPTIONS,
  createSessionToken,
  isAdminRequest,
  verifyAdminPin,
} from '@/lib/adminAuth';

export async function GET(request) {
  return NextResponse.json({
    success: true,
    authenticated: isAdminRequest(request),
  });
}

export async function POST(request) {
  try {
    const { pin } = await request.json();
    if (!verifyAdminPin(pin)) {
      return NextResponse.json(
        { success: false, error: 'Incorrect Admin PIN. Access denied.' },
        { status: 401 }
      );
    }

    const token = createSessionToken();
    const res = NextResponse.json({ success: true, authenticated: true });
    res.cookies.set(ADMIN_COOKIE_NAME, token, ADMIN_COOKIE_OPTIONS);
    return res;
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid login payload' },
      { status: 400 }
    );
  }
}

export async function DELETE() {
  const res = NextResponse.json({ success: true, authenticated: false });
  res.cookies.set(ADMIN_COOKIE_NAME, '', {
    ...ADMIN_COOKIE_OPTIONS,
    maxAge: 0,
  });
  return res;
}
