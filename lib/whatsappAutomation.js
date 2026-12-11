import fs from 'fs';
import path from 'path';
import { parseBookingQuery, generateAiQuote } from './aiBookingEngine.js';
import { generateAutonomousReply } from './whatsappAiAgent.js';
import { BUSINESS } from './constants.js';

// Paths for persistence
const DATA_DIR = path.join(process.cwd(), 'data');
const STATE_FILE = path.join(DATA_DIR, 'whatsapp_state.json');
const CHATS_FILE = path.join(DATA_DIR, 'whatsapp_chats.json');
const LEADS_FILE = path.join(DATA_DIR, 'whatsapp_leads.json');
const OUTBOX_FILE = path.join(DATA_DIR, 'whatsapp_outbox.json');

function ensureDataDir() {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
  } catch (err) {
    console.warn('[WA Automation] Could not create data dir:', err.message);
  }
}

// ═════════════════════════════════════════════════════════════════════
// 1. STATE MANAGEMENT
// ═════════════════════════════════════════════════════════════════════
const DEFAULT_STATE = {
  status: 'DISCONNECTED', // 'DISCONNECTED' | 'WAITING_FOR_QR' | 'CONNECTING' | 'CONNECTED'
  pairedPhone: '+91 99083 00718',
  businessName: 'MANA Tours & Travels',
  autoPilot: true,
  autoReplyDelayMs: 1800,
  defaultAdvanceCab: 500,
  defaultAdvanceOutstation: 1000,
  defaultAdvanceTour: 2000,
  upiId: '9908300718@upi',
  upiPayeeName: 'MANA Tours and Travels',
  qrDataUrl: null,
  pairingCode: null,
  pairingMethod: 'code',
  lastUpdated: new Date().toISOString(),
  stats: {
    totalChats: 28,
    autoQuotesSent: 46,
    leadsCaptured: 19,
    paymentRequestsSent: 12,
    activeBookings: 7,
  },
};

export function getWhatsAppState() {
  ensureDataDir();
  try {
    if (fs.existsSync(STATE_FILE)) {
      const data = fs.readFileSync(STATE_FILE, 'utf8');
      return { ...DEFAULT_STATE, ...JSON.parse(data) };
    }
  } catch (err) {
    console.warn('[WA Automation] Read state error:', err.message);
  }
  return DEFAULT_STATE;
}

export function updateWhatsAppState(updates = {}) {
  ensureDataDir();
  try {
    const current = getWhatsAppState();
    const updated = {
      ...current,
      ...updates,
      lastUpdated: new Date().toISOString(),
      stats: {
        ...current.stats,
        ...(updates.stats || {}),
      },
    };
    fs.writeFileSync(STATE_FILE, JSON.stringify(updated, null, 2), 'utf8');
    return updated;
  } catch (err) {
    console.warn('[WA Automation] Write state error:', err.message);
    return DEFAULT_STATE;
  }
}

// ═════════════════════════════════════════════════════════════════════
// 2. CHAT CONVERSATIONS MANAGEMENT
// ═════════════════════════════════════════════════════════════════════
const SEED_CHATS = [
  {
    id: 'chat-919848012345',
    phone: '+91 98480 12345',
    name: 'Suresh Kumar',
    category: 'pilgrimage',
    route: 'Kadapa → Tirupati',
    vehicle: 'Toyota Innova Crysta',
    language: 'Telugu',
    lastMessage: 'కడప నుండి తిరుపతి క్రిస్టా రేట్ ఎంతండి? రేపు మార్నింగ్ 5 AM కి కావాలి.',
    lastMessageTime: '10 mins ago',
    unread: false,
    status: 'Quote Sent',
    estimatedFare: 3499,
    messages: [
      {
        id: 'm1',
        sender: 'customer',
        text: 'కడప నుండి తిరుపతి క్రిస్టా రేట్ ఎంతండి? రేపు మార్నింగ్ 5 AM కి కావాలి.',
        time: '07:22 AM',
        timestamp: Date.now() - 600000,
      },
      {
        id: 'm2',
        sender: 'bot',
        text: 'నమస్కారం సురేష్ గారు! MANA Tours & Travels Kadapa కు స్వాగతం.\n\n📍 రూట్: Kadapa → Tirupati\n🚗 వాహనం: Toyota Innova Crysta (7+1 Luxury)\n💰 బేస్ ఫేర్: ₹3,499 (Same-Day Round Trip Base)\n✨ ఫీచర్లు: డ్రైవర్ బాటా & AC ఇంక్లూడెడ్, క్లీన్ వెహికల్.\n\nమీ పిక్-అప్ సమయం మరియు లొకేషన్ పంపండి, లేదా బుకింగ్ & పేమెంట్ వివరాల కోసం +91 99083 00718 కి నేరుగా కాల్ చేయండి.',
        time: '07:22 AM',
        timestamp: Date.now() - 590000,
      },
    ],
  },
  {
    id: 'chat-919440156789',
    phone: '+91 94401 56789',
    name: 'Anand Reddy',
    category: 'self-drive',
    route: 'Self-Drive Car in Kadapa',
    vehicle: 'Mahindra XUV 3XO SUV',
    language: 'English',
    lastMessage: 'Is the Stealth Black XUV 3XO available for this weekend? What is the deposit?',
    lastMessageTime: '45 mins ago',
    unread: true,
    status: 'Follow-up Due',
    estimatedFare: 1999,
    messages: [
      {
        id: 'm3',
        sender: 'customer',
        text: 'Is the Stealth Black XUV 3XO available for this weekend? What is the deposit?',
        time: '06:50 AM',
        timestamp: Date.now() - 2700000,
      },
      {
        id: 'm4',
        sender: 'bot',
        text: 'Hello Anand! Welcome to MANA Tours & Travels Kadapa.\n\n🔑 *Mahindra XUV 3XO (Stealth Black Sunroof SUV)* is available!\n💰 Tariff: ₹1,999/day (24 Hours · payable in advance)\n🛡️ Security Deposit: ₹15,000 (100% Refundable upon safe return) OR park a Two-Wheeler with original documents at our Kadapa hub.\n🚀 Inclusions: Doorstep delivery in Kadapa, FASTag enabled (tolls at actuals), sanitized cabin.\n\nWould you like us to reserve this vehicle for Saturday?',
        time: '06:51 AM',
        timestamp: Date.now() - 2640000,
      },
    ],
  },
  {
    id: 'chat-919701234567',
    phone: '+91 97012 34567',
    name: 'Pooja Sharma',
    category: 'tour-packages',
    route: 'Kadapa → Gandikota & Belum Caves',
    vehicle: 'Swift Dzire Sedan',
    language: 'English',
    lastMessage: 'Can you please share Gandikota 1-day itinerary with sunrise gorge view?',
    lastMessageTime: '2 hours ago',
    unread: false,
    status: 'Advance Paid',
    estimatedFare: 3299,
    messages: [
      {
        id: 'm5',
        sender: 'customer',
        text: 'Can you please share Gandikota 1-day itinerary with sunrise gorge view?',
        time: '05:30 AM',
        timestamp: Date.now() - 7200000,
      },
      {
        id: 'm6',
        sender: 'bot',
        text: 'Hello Pooja! Here is our curated Gandikota + Belum Caves 1-Day Itinerary:\n\n06:00 AM: Pickup from Kadapa\n07:30 AM: Gandikota Fort, Pennar Gorge viewpoint & Mylavaram Dam\n01:00 PM: Traditional lunch break\n02:30 PM: Belum Caves underground exploration\n07:00 PM: Return drop to Kadapa\n\nPackage: ₹3,299 all-inclusive (Sedan AC + Chauffeur + Fuel). Advance received: ₹1,000. Booking Confirmed!',
        time: '05:32 AM',
        timestamp: Date.now() - 7100000,
      },
    ],
  },
  {
    id: 'chat-919123456780',
    phone: '+91 91234 56780',
    name: 'Kiran Varma',
    category: 'airport-transfers',
    route: 'Kadapa → Bangalore Airport (BLR)',
    vehicle: 'Toyota Etios Sedan',
    language: 'English',
    lastMessage: 'Need flight pickup tomorrow midnight from Kempegowda Airport to Kadapa.',
    lastMessageTime: '3 hours ago',
    unread: false,
    status: 'Confirmed',
    estimatedFare: 5999,
    messages: [
      {
        id: 'm7',
        sender: 'customer',
        text: 'Need flight pickup tomorrow midnight from Kempegowda Airport to Kadapa.',
        time: '04:15 AM',
        timestamp: Date.now() - 10800000,
      },
      {
        id: 'm8',
        sender: 'bot',
        text: 'Namaste Kiran! Kempegowda International Airport (BLR) to Kadapa door pickup:\n\n🚗 Vehicle: Dedicated AC Sedan (Etios)\n💰 Fixed Airport Fare: ₹5,999 (Including Toll & Parking Buffer)\n✈️ Driver tracks flight number for zero wait hassle.\n\nBooking assigned to Chauffeur Desk. Have a pleasant flight!',
        time: '04:16 AM',
        timestamp: Date.now() - 10740000,
      },
    ],
  },
];

export function getWhatsAppChats() {
  ensureDataDir();
  try {
    if (fs.existsSync(CHATS_FILE)) {
      const data = fs.readFileSync(CHATS_FILE, 'utf8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.warn('[WA Automation] Read chats error:', err.message);
  }
  // Initialize with seed data
  try {
    fs.writeFileSync(CHATS_FILE, JSON.stringify(SEED_CHATS, null, 2), 'utf8');
  } catch (e) {}
  return SEED_CHATS;
}

export function saveWhatsAppChats(chats) {
  ensureDataDir();
  try {
    fs.writeFileSync(CHATS_FILE, JSON.stringify(chats, null, 2), 'utf8');
    return true;
  } catch (err) {
    console.warn('[WA Automation] Save chats error:', err.message);
    return false;
  }
}

export function getChatByPhone(phone) {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const chats = getWhatsAppChats();
  return chats.find((c) => c.phone.replace(/[^0-9]/g, '').endsWith(cleanPhone.slice(-10)));
}

// ═════════════════════════════════════════════════════════════════════
// 3. CRM LEADS MANAGEMENT
// ═════════════════════════════════════════════════════════════════════
export function getWhatsAppLeads() {
  ensureDataDir();
  try {
    if (fs.existsSync(LEADS_FILE)) {
      const data = fs.readFileSync(LEADS_FILE, 'utf8');
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.warn('[WA Automation] Read leads error:', err.message);
  }

  // Derive initial leads from chats
  const initialLeads = SEED_CHATS.map((c, i) => ({
    id: `lead-wa-${i + 1}`,
    phone: c.phone,
    name: c.name,
    route: c.route,
    vehicle: c.vehicle,
    category: c.category,
    status: c.status,
    estimatedFare: c.estimatedFare,
    createdTime: c.lastMessageTime,
    notes: `WhatsApp auto-inquiry recorded for ${c.route}`,
    lastUpdated: new Date().toISOString(),
  }));

  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(initialLeads, null, 2), 'utf8');
  } catch (e) {}
  return initialLeads;
}

export function updateWhatsAppLead(leadId, updates = {}) {
  const leads = getWhatsAppLeads();
  const idx = leads.findIndex((l) => l.id === leadId || l.phone === leadId);
  if (idx !== -1) {
    leads[idx] = {
      ...leads[idx],
      ...updates,
      lastUpdated: new Date().toISOString(),
    };
    try {
      fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf8');
      return leads[idx];
    } catch (e) {}
  }
  return null;
}

// ═════════════════════════════════════════════════════════════════════
// 4. OUTBOX QUEUE (From Web Dashboard to WhatsApp Gateway)
// ═════════════════════════════════════════════════════════════════════
export function queueOutboxMessage({ toPhone, text, type = 'text', metadata = {} }) {
  ensureDataDir();
  try {
    let outbox = [];
    if (fs.existsSync(OUTBOX_FILE)) {
      outbox = JSON.parse(fs.readFileSync(OUTBOX_FILE, 'utf8'));
    }
    const item = {
      id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      toPhone,
      text,
      type,
      metadata,
      createdAt: new Date().toISOString(),
      status: 'PENDING',
    };
    outbox.push(item);
    fs.writeFileSync(OUTBOX_FILE, JSON.stringify(outbox, null, 2), 'utf8');
    return item;
  } catch (err) {
    console.warn('[WA Automation] Queue outbox error:', err.message);
    return null;
  }
}

export function popPendingOutboxMessages() {
  ensureDataDir();
  try {
    if (!fs.existsSync(OUTBOX_FILE)) return [];
    const outbox = JSON.parse(fs.readFileSync(OUTBOX_FILE, 'utf8'));
    const pending = outbox.filter((m) => m.status === 'PENDING');
    if (pending.length > 0) {
      // Mark as processed
      const remaining = outbox.filter((m) => m.status !== 'PENDING');
      fs.writeFileSync(OUTBOX_FILE, JSON.stringify(remaining, null, 2), 'utf8');
    }
    return pending;
  } catch (err) {
    return [];
  }
}


async function forwardLeadToSheetWebhook(leadData) {
  const webhookUrl = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!webhookUrl || !webhookUrl.startsWith('http')) return;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        timestamp: new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' }),
        name: leadData.name || 'Direct WhatsApp Guest',
        phone: leadData.phone,
        service: leadData.category || 'WhatsApp Inbound',
        tripType: leadData.route || 'Local/Outstation',
        vehicleChoice: leadData.vehicle || 'Executive Sedan',
        pickup: 'Kadapa (WhatsApp)',
        destination: leadData.route || '',
        travelDate: 'Flexible / WhatsApp Chat',
        returnDate: 'N/A',
        passengers: '1-4',
        notes: leadData.notes || 'Inquired on WhatsApp',
        estimatedPrice: leadData.estimatedFare ? `₹${leadData.estimatedFare}` : '',
        sourceUrl: 'WhatsApp (+91 99083 00718)',
        status: '🟡 WhatsApp Lead',
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (err) {
    // Non-blocking
  }
}

// ═════════════════════════════════════════════════════════════════════
// 5. INCOMING MESSAGE PROCESSOR & AI AUTO-REPLY ENGINE
// ═════════════════════════════════════════════════════════════════════
export async function processCustomerInbound({ phone, name = 'Customer', messageText }) {
  const cleanPhone = phone.startsWith('+') ? phone : `+${phone}`;
  const rawText = (messageText || '').trim();
  const state = getWhatsAppState();

  // 1. Load existing chat history for multi-turn context
  const chats = getWhatsAppChats();
  let chat = chats.find((c) => c.phone.replace(/[^0-9]/g, '').endsWith(cleanPhone.replace(/[^0-9]/g, '').slice(-10)));

  // 2. Generate grounded Website-KB response with strict Payment Non-Disclosure Guardrail
  const aiResult = await generateAutonomousReply({
    messageText: rawText,
    name,
    history: chat?.messages || [],
  });

  const parsed = aiResult.parsed || parseBookingQuery(rawText);
  const quote = aiResult.quote || generateAiQuote(parsed);
  const isTelugu = parsed.hasTeluguChars || aiResult.replyText.includes('నమస్కారం');
  const replyText = aiResult.replyText;
  const isPaymentRedirect = aiResult.isPaymentRedirect;

  // 3. Update Conversation History
  const nowTime = new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

  const customerMsg = {
    id: `m-cust-${Date.now()}`,
    sender: 'customer',
    text: rawText,
    time: nowTime,
    timestamp: Date.now(),
  };

  const botMsg = {
    id: `m-bot-${Date.now() + 1}`,
    sender: 'bot',
    text: replyText,
    time: nowTime,
    timestamp: Date.now() + 1000,
    provider: aiResult.provider,
  };

  if (chat) {
    chat.lastMessage = rawText;
    chat.lastMessageTime = 'Just now';
    chat.unread = false;
    chat.messages.push(customerMsg);
    if (state.autoPilot) {
      chat.messages.push(botMsg);
    }
    chat.estimatedFare = quote.estimatedFare || chat.estimatedFare;
    chat.route = quote.routeLabel || chat.route;
    chat.vehicle = quote.vehicle?.name || chat.vehicle;
    if (isPaymentRedirect) {
      chat.status = 'Call Requested (Payment)';
    }
  } else {
    chat = {
      id: `chat-${cleanPhone.replace(/[^0-9]/g, '')}`,
      phone: cleanPhone,
      name: name,
      category: quote.serviceCategory,
      route: quote.routeLabel,
      vehicle: quote.vehicle?.name || 'Executive Sedan',
      language: isTelugu ? 'Telugu' : 'English',
      lastMessage: rawText,
      lastMessageTime: 'Just now',
      unread: false,
      status: isPaymentRedirect ? 'Call Requested (Payment)' : 'Quote Sent',
      estimatedFare: quote.estimatedFare,
      messages: state.autoPilot ? [customerMsg, botMsg] : [customerMsg],
    };
    chats.unshift(chat);
  }

  saveWhatsAppChats(chats);

  // 4. Update Leads CRM
  const leads = getWhatsAppLeads();
  let lead = leads.find((l) => l.phone.replace(/[^0-9]/g, '').endsWith(cleanPhone.replace(/[^0-9]/g, '').slice(-10)));
  if (lead) {
    lead.status = isPaymentRedirect ? 'Call Requested (Payment)' : 'Quote Sent';
    lead.route = quote.routeLabel;
    lead.vehicle = quote.vehicle?.name || lead.vehicle;
    lead.estimatedFare = quote.estimatedFare;
    lead.lastUpdated = new Date().toISOString();
  } else {
    const createdLead = {
      id: `lead-wa-${Date.now()}`,
      phone: cleanPhone,
      name: name,
      route: quote.routeLabel,
      vehicle: quote.vehicle?.name || 'Executive Sedan',
      category: quote.serviceCategory,
      status: isPaymentRedirect ? 'Call Requested (Payment)' : 'New Enquiry',
      estimatedFare: quote.estimatedFare,
      createdTime: 'Just now',
      notes: `Inquiry: "${rawText.slice(0, 80)}"`,
      lastUpdated: new Date().toISOString(),
    };
    leads.unshift(createdLead);
    forwardLeadToSheetWebhook(createdLead);
  }

  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2), 'utf8');
  } catch (e) {}

  // 5. Update overall stats
  updateWhatsAppState({
    stats: {
      totalChats: chats.length,
      autoQuotesSent: (state.stats?.autoQuotesSent || 0) + 1,
      leadsCaptured: leads.length,
    },
  });

  return {
    shouldReply: state.autoPilot,
    replyText,
    provider: aiResult.provider,
    isPaymentRedirect,
    quote,
    chat,
  };
}

// ═════════════════════════════════════════════════════════════════════
// 6. UPI PAYMENT DETAILS GENERATOR
// ═════════════════════════════════════════════════════════════════════
export function generateUpiDetails({ amount = 500, customerPhone = '', tripNote = 'Trip Advance' }) {
  const state = getWhatsAppState();
  const safeAmount = Math.max(1, Number(amount) || 500);
  const upiId = state.upiId || '9908300718@upi';
  const payee = state.upiPayeeName || 'MANA Tours and Travels';
  const note = `${payee} - ${tripNote} (${customerPhone.slice(-4)})`;
  const upiLink = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(payee)}&am=${safeAmount}&cu=INR&tn=${encodeURIComponent(note)}`;

  return {
    upiId,
    payee,
    amount: safeAmount,
    note,
    upiLink,
  };
}
