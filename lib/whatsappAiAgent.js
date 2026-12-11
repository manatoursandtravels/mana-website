import { BUSINESS } from './constants.js';
import { buildFullWebsiteKnowledgeContext, searchWebsiteKnowledgeBase } from './websiteKnowledgeBase.js';
import { parseBookingQuery, generateAiQuote } from './aiBookingEngine.js';

const PAYMENT_KEYWORDS = [
  'payment',
  'pay now',
  'how to pay',
  'where to pay',
  'upi',
  'gpay',
  'google pay',
  'phonepe',
  'phone pe',
  'paytm',
  'qr',
  'scanner',
  'bank',
  'account number',
  'acc no',
  'ifsc',
  'neft',
  'imps',
  'rtgs',
  'advance amount',
  'booking advance',
  'send advance',
  'pay advance',
  'token amount',
  'payment link',
  'refund status',
  'money transfer',
  'పేమెంట్',
  'అడ్వాన్స్',
  'యూపీఐ',
  'ఫోన్ పే',
  'గూగుల్ పే',
  'బ్యాంక్',
  'అకౌంట్',
  'డబ్బులు',
  'కట్టాలి',
  'పంపాలి',
];

export function isTeluguMessage(text = '') {
  return /[\u0C00-\u0C7F]/.test(text);
}

/**
 * Layer 1 Guardrail: Detects any inquiry requesting payment methods, UPI, bank details,
 * advance payment links, or transfer instructions.
 */
export function detectPaymentIntent(text = '') {
  const lower = (text || '').toLowerCase();
  if (!lower.trim()) return false;

  if (PAYMENT_KEYWORDS.some((kw) => lower.includes(kw))) {
    return true;
  }

  // Catch standalone "pay", "paid", "paying", "advance" with payment context
  if (/\b(pay|paid|paying|advance|upi|gpay|phonepe|paytm)\b/i.test(lower)) {
    return true;
  }

  return false;
}

export function buildPaymentCallReply({ name = 'Guest', isTelugu = false } = {}) {
  const pavan = BUSINESS.phone.pavanDisplay;
  const desk = BUSINESS.phone.helpdeskDisplay;
  const cleanName = name && name !== 'Customer' && name !== 'Guest' ? name : '';

  if (isTelugu) {
    return (
      `నమస్కారం${cleanName ? ` ${cleanName} గారు` : ''}! MANA Tours & Travels ను సంప్రదించినందుకు ధన్యవాదాలు.\n\n` +
      `భద్రతా కారణాల దృష్ట్యా మేము వాట్సాప్ ఆటోమేటెడ్ చాట్ ద్వారా పేమెంట్, UPI, బ్యాంక్ ఖాతా లేదా అడ్వాన్స్ వివరాలను షేర్ చేయము.\n\n` +
      `దయచేసి పేమెంట్ మరియు బుకింగ్ కన్ఫర్మేషన్ కోసం మా నంబర్లకు నేరుగా కాల్ చేయండి:\n` +
      `📞 పవన్ (ఫ్లీట్ & సెల్ఫ్ డ్రైవ్): ${pavan}\n` +
      `📞 హెల్ప్‌డెస్క్ (24/7 బుకింగ్స్): ${desk}\n\n` +
      `మీ ట్రిప్ తేదీలు, వాహనం లేదా రూట్ వివరాలు ఉంటే ఇక్కడ మెసేజ్ చేయండి — నేను వెంటనే వివరాలు అందిస్తాను!`
    );
  }

  return (
    `Namaste${cleanName ? ` ${cleanName}` : ''}! Thank you for reaching out to MANA Tours & Travels Kadapa.\n\n` +
    `For security and clarity, we do not disclose payment, UPI, bank account, or advance transfer details over automated chat.\n\n` +
    `Please call our team directly for payment and booking confirmation:\n` +
    `📞 Pavan (Fleet & Self-Drive): ${pavan}\n` +
    `📞 Helpdesk (24/7 Bookings): ${desk}\n\n` +
    `If you have questions about vehicles, routes, self-drive rules, or availability, feel free to ask right here!`
  );
}

/**
 * Layer 2 Guardrail: Scans any LLM or template response and strips/blocks any leaked
 * UPI handles, payment deep links, IFSC codes, or bank account patterns.
 */
export function sanitizeNoPaymentDetails(reply = '', isTelugu = false) {
  if (!reply) return '';

  const sensitivePattern =
    /(upi:\/\/[^\s]+|[a-zA-Z0-9._-]+@(upi|ybl|ibl|axl|okaxis|okhdfcbank|okicici|oksbi|paytm|apl)\b|\bIFSC\b|\baccount\s*(no|number)\b|\bgpay\b|\bphonepe\b|\bpaytm\b)/i;

  if (sensitivePattern.test(reply)) {
    const cleaned = reply
      .replace(/upi:\/\/[^\s]+/gi, '[Call for payment details]')
      .replace(/[a-zA-Z0-9._-]+@(upi|ybl|ibl|axl|okaxis|okhdfcbank|okicici|oksbi|paytm|apl)\b/gi, '[Call for payment details]')
      .trim();

    const suffix = isTelugu
      ? `\n\n📞 పేమెంట్ వివరాల కోసం నేరుగా కాల్ చేయండి: ${BUSINESS.phone.pavanDisplay} / ${BUSINESS.phone.helpdeskDisplay}`
      : `\n\n📞 For payment details, please call ${BUSINESS.phone.pavanDisplay} or ${BUSINESS.phone.helpdeskDisplay} directly.`;

    return cleaned.includes(BUSINESS.phone.pavanDisplay) ? cleaned : `${cleaned}${suffix}`;
  }

  return reply;
}

function buildSystemPrompt() {
  const kb = buildFullWebsiteKnowledgeContext();
  return [
    `You are the official 24/7 Autonomous Travel Concierge for MANA Tours & Travels (Kadapa, Andhra Pradesh).`,
    `You reply to customers politely, concisely, and helpfully using ONLY the verified website knowledge base below.`,
    ``,
    `STRICT RULES (NEVER VIOLATE):`,
    `1. NEVER disclose any payment details: no UPI IDs, no payment links, no QR codes, no bank account numbers, no IFSC, no GPay/PhonePe/Paytm transfer numbers, and do NOT instruct customers to pay an advance online.`,
    `2. Whenever a user asks anything about how/where/when to pay, booking advance, UPI, bank details, QR, or payment confirmation, DO NOT answer with payment info — instruct them to call our contact numbers directly: Pavan (${BUSINESS.phone.pavanDisplay}) or Helpdesk (${BUSINESS.phone.helpdeskDisplay}).`,
    `3. Match the customer's language naturally: reply in Telugu (తెలుగు) if they write in Telugu, and clear warm English if they write in English.`,
    `4. Never invent prices, vehicles, discounts, or policies that are not in the Knowledge Base. If an exact outstation cab fare says "Call for Best Fare", explain that exact trip quotes depend on pickup, stops, tolls, and dates, and invite them to share those details or call ${BUSINESS.phone.pavanDisplay}.`,
    `5. Keep WhatsApp replies crisp and readable (short paragraphs or bullet points, max ~150 words) and ask one helpful next-step question (like travel date, pickup area, or passenger count) to capture their booking lead.`,
    `6. Never mention the name "Jyothi" — our desks are "Pavan" (${BUSINESS.phone.pavanDisplay}) and "Helpdesk" (${BUSINESS.phone.helpdeskDisplay}).`,
    ``,
    `VERIFIED WEBSITE KNOWLEDGE BASE:`,
    kb,
  ].join('\n');
}

async function callOllama({ systemPrompt, messages }) {
  const baseUrl = process.env.OLLAMA_BASE_URL;
  if (!baseUrl) return null;
  const model = process.env.OLLAMA_MODEL || 'llama3.1:8b';
  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, '')}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        stream: false,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

async function callGroq({ systemPrompt, messages }) {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) return null;
  const model = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';
  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 450,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

async function callGemini({ systemPrompt, messages }) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  const model = process.env.GEMINI_MODEL || 'gemini-2.5-flash';
  try {
    const contents = messages.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: {
            temperature: 0.3,
            maxOutputTokens: 450,
          },
        }),
        signal: AbortSignal.timeout(10000),
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim() || null;
  } catch {
    return null;
  }
}

async function callOpenRouter({ systemPrompt, messages }) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) return null;
  const model = process.env.OPENROUTER_MODEL || 'meta-llama/llama-3.3-70b-instruct:free';
  try {
    const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: 450,
        messages: [{ role: 'system', content: systemPrompt }, ...messages],
      }),
      signal: AbortSignal.timeout(12000),
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data?.choices?.[0]?.message?.content?.trim() || null;
  } catch {
    return null;
  }
}

/**
 * Deterministic zero-API-key fallback grounded in Website Knowledge Base & Booking Engine.
 */
function buildDeterministicKbReply({ messageText, name, parsed, quote }) {
  const isTelugu = isTeluguMessage(messageText) || parsed.hasTeluguChars;
  const cleanName = name && name !== 'Customer' && name !== 'Guest' ? name : '';
  const greeting = isTelugu
    ? `నమస్కారం${cleanName ? ` ${cleanName} గారు` : ''}!`
    : `Namaste${cleanName ? ` ${cleanName}` : ''}!`;

  const lower = (messageText || '').toLowerCase();

  // 1. Self-drive specific policy/document/deposit/pricing queries
  if (
    parsed.isSelfDrive ||
    lower.includes('deposit') ||
    lower.includes('document') ||
    lower.includes('kyc') ||
    lower.includes('licence') ||
    lower.includes('license') ||
    lower.includes('aadhaar') ||
    lower.includes('two wheeler') ||
    lower.includes('fuel')
  ) {
    if (isTelugu) {
      return (
        `${greeting} MANA సెల్ఫ్-డ్రైవ్ కార్ల వివరాలు:\n` +
        `🚗 వాహనాలు & రోజువారీ రేట్లు:\n` +
        `• Sedan (Dzire/Etios): ₹1,499/day\n` +
        `• Mahindra XUV 3XO (Black Edition): ₹1,999/day\n` +
        `• Maruti Ertiga (7-Seater): ₹2,500/day\n` +
        `• Toyota Innova Crysta: ₹2,999/day\n` +
        `🛡️ సెక్యూరిటీ: ₹15,000 రీఫండబుల్ డిపాజిట్ లేదా ఒరిజినల్ డాక్యుమెంట్లతో టూ-వీలర్ సెక్యూరిటీ.\n` +
        `🪪 డాక్యుమెంట్లు: ఒరిజినల్ డ్రైవింగ్ లైసెన్స్ & ఆధార్ కార్డ్ (2-నిమిషాల ఆన్‌లైన్ KYC).\n` +
        `⛽ ఫ్యూయల్: 0% మార్కప్ (తీసుకున్న స్థాయిలోనే తిరిగి ఇవ్వాలి).\n\n` +
        `మీ ప్రయాణ తేదీలు మరియు కావలసిన కారును పంపండి, లేదా నేరుగా కాల్ చేయండి: ${BUSINESS.phone.pavanDisplay}`
      );
    }

    return (
      `${greeting} Here are our Self-Drive Car details in Kadapa:\n` +
      `🚗 *24-Hour Tariffs:*\n` +
      `• Sedan (Dzire / Etios): ₹1,499/day\n` +
      `• Mahindra XUV 3XO Black Edition: ₹1,999/day\n` +
      `• Maruti Ertiga (7-Seater): ₹2,500/day\n` +
      `• Toyota Innova Crysta: ₹2,999/day\n` +
      `🛡️ *Security:* ₹15,000 refundable deposit OR park a Two-Wheeler with original documents at our Kadapa hub.\n` +
      `🪪 *Documents Needed:* Original Valid Driving Licence & Aadhaar Card (min age 21).\n` +
      `⛽ *Fuel:* Customer-managed (0% fuel markup).\n\n` +
      `Which vehicle and pickup date would you like to reserve? For instant confirmation, call ${BUSINESS.phone.pavanDisplay}.`
    );
  }

  // 2. Fleet Partner / Attach Car queries
  if (parsed.serviceCategory === 'partner' || lower.includes('attach') || lower.includes('70%') || lower.includes('owner')) {
    if (isTelugu) {
      return (
        `${greeting} మీ కారును MANA టూర్స్‌కు అటాచ్ చేయడానికి స్వాగతం!\n` +
        `• Tier 1 (2021–2026 మోడల్స్): 70% నెట్ రెవెన్యూ షేర్\n` +
        `• Tier 2 (2017–2020 మోడల్స్): 65% షేర్ (ఆన్-డిమాండ్)\n` +
        `• Tier 3 (2012–2016 మోడల్స్): DCO / ఆన్-డిమాండ్ ఓవర్‌ఫ్లో ట్రిప్స్\n` +
        `• జాయినింగ్ ఫీజు: ₹0 · లిఖితపూర్వక అగ్రిమెంట్.\n\n` +
        `మీ కారు మోడల్, సంవత్సరం మరియు నగరం (కడప/తిరుపతి/కర్నూలు/ఆదోని) పంపండి లేదా పవన్ గారికి కాల్ చేయండి: ${BUSINESS.phone.pavanDisplay}`
      );
    }
    return (
      `${greeting} Here are our *MANA Fleet Partner* details:\n` +
      `• *Tier 1 (2021–2026 models):* 70% net revenue share\n` +
      `• *Tier 2 (2017–2020 models):* 65% flexible on-demand share\n` +
      `• *Tier 3 (2012–2016 models):* Eligible for Driver-Cum-Owner (DCO) overflow dispatch\n` +
      `• *Joining Fee:* ₹0 · Formal written agreement included.\n\n` +
      `Reply with your car model, year & city (or apply at https://${BUSINESS.website}/partner), or call Pavan directly at ${BUSINESS.phone.pavanDisplay}.`
    );
  }

  // 3. Used cars queries
  if (parsed.serviceCategory === 'used_cars') {
    return (
      `${greeting} MANA Certified Used Cars in Kadapa undergo a 150-point inspection with genuine odometer logs and Kadapa RTO RC transfer.\n` +
      `Browse current stock & free car valuation at https://${BUSINESS.website}/used-cars, or call ${BUSINESS.phone.pavanDisplay} to book a doorstep test drive!`
    );
  }

  // 4. Route / Cab / Pilgrimage / Tour queries
  if (quote.destination && quote.destination !== 'Custom Route') {
    if (isTelugu) {
      return (
        `${greeting} మీ ప్రయాణ వివరాలు:\n` +
        `📍 రూట్: ${quote.routeLabel}\n` +
        `🚗 వాహనం: ${quote.vehicle.name} (${quote.vehicle.seats})\n` +
        `💰 అంచనా బేస్ ఫేర్: ₹${quote.estimatedFare.toLocaleString('en-IN')} నుండి ప్రారంభం\n` +
        `✨ చేర్చబడినవి: ${quote.inclusions.slice(0, 2).join(', ')}\n\n` +
        `మీ ప్రయాణ తేదీ, సమయం మరియు పిక్-అప్ లొకేషన్ పంపండి లేదా నేరుగా కాల్ చేయండి: ${BUSINESS.phone.pavanDisplay} / ${BUSINESS.phone.helpdeskDisplay}`
      );
    }
    return (
      `${greeting} Here is your route estimate from MANA Tours & Travels:\n` +
      `📍 *Route:* ${quote.routeLabel}\n` +
      `🚗 *Vehicle:* ${quote.vehicle.name} (${quote.vehicle.seats})\n` +
      `📋 *Plan:* ${quote.tripType}\n` +
      `💰 *Est. Base:* Starts from ₹${quote.estimatedFare.toLocaleString('en-IN')}\n` +
      `✨ *Includes:* ${quote.inclusions.slice(0, 2).join(', ')}\n\n` +
      `Please share your travel date, pickup point, and return schedule—or call ${BUSINESS.phone.pavanDisplay} / ${BUSINESS.phone.helpdeskDisplay} for final confirmation.`
    );
  }

  // 5. General Website Knowledge Search fallback
  const matchedSections = searchWebsiteKnowledgeBase(messageText, 2);
  const snippet = matchedSections
    .map((s) => `*${s.title}:*\n${s.content.split('\n').slice(0, 4).join('\n')}`)
    .join('\n\n');

  if (isTelugu) {
    return (
      `${greeting} MANA టూర్స్ & ట్రావెల్స్ కడప (5.0★ రేటింగ్) కు స్వాగతం!\n\n` +
      `మేము సెల్ఫ్-డ్రైవ్ కార్లు (₹1,499/రోజు నుండి), తిరుపతి/శ్రీశైలం దర్శన క్యాబ్స్, బెంగళూరు/హైదరాబాద్ ఎయిర్‌పోర్ట్ డ్రాప్స్, గండికోట టూర్స్ మరియు కార్ అటాచ్‌మెంట్ సేవలు 24/7 అందిస్తున్నాము.\n\n` +
      `దయచేసి మీ రూట్, తేదీ మరియు ప్రయాణీకుల సంఖ్య పంపండి లేదా నేరుగా కాల్ చేయండి:\n📞 ${BUSINESS.phone.pavanDisplay} / ${BUSINESS.phone.helpdeskDisplay}`
    );
  }

  return (
    `${greeting} Welcome to MANA Tours & Travels Kadapa (5.0★ Rated, 24/7 Dispatch).\n\n` +
    `${snippet}\n\n` +
    `Share your destination, travel date, or car choice here—or call ${BUSINESS.phone.pavanDisplay} / ${BUSINESS.phone.helpdeskDisplay} anytime!`
  );
}

/**
 * Main autonomous reply entrypoint shared by:
 * - Self-hosted Baileys WhatsApp Gateway (gateway.mjs)
 * - Official Meta WhatsApp Cloud API Webhook (/api/whatsapp/webhook)
 * - On-Site AI Concierge Widget (/api/chat)
 * - Admin Simulator (/api/whatsapp/control)
 */
export async function generateAutonomousReply({
  messageText = '',
  name = 'Customer',
  history = [],
} = {}) {
  const rawText = (messageText || '').trim();
  const isTelugu = isTeluguMessage(rawText);
  const parsed = parseBookingQuery(rawText);
  const quote = generateAiQuote(parsed);

  // Layer 1 Guardrail: Immediate payment redirect before LLM or quote engine
  if (detectPaymentIntent(rawText)) {
    return {
      replyText: buildPaymentCallReply({ name, isTelugu }),
      isPaymentRedirect: true,
      provider: 'payment-guardrail',
      parsed,
      quote,
    };
  }

  const systemPrompt = buildSystemPrompt();
  const recentHistory = Array.isArray(history)
    ? history
        .slice(-6)
        .filter((m) => m && m.text)
        .map((m) => ({
          role: m.sender === 'customer' || m.role === 'user' ? 'user' : 'assistant',
          content: String(m.text),
        }))
    : [];

  const llmMessages = [
    ...recentHistory,
    {
      role: 'user',
      content: name && name !== 'Customer' && name !== 'Guest' ? `[Customer Name: ${name}] ${rawText}` : rawText,
    },
  ];

  // Try free/open-source LLM providers in priority order
  let provider = 'website-kb-fallback';
  let replyText = await callOllama({ systemPrompt, messages: llmMessages });
  if (replyText) provider = 'ollama';

  if (!replyText) {
    replyText = await callGroq({ systemPrompt, messages: llmMessages });
    if (replyText) provider = 'groq-llama';
  }

  if (!replyText) {
    replyText = await callGemini({ systemPrompt, messages: llmMessages });
    if (replyText) provider = 'gemini-free';
  }

  if (!replyText) {
    replyText = await callOpenRouter({ systemPrompt, messages: llmMessages });
    if (replyText) provider = 'openrouter-free';
  }

  if (!replyText) {
    replyText = buildDeterministicKbReply({ messageText: rawText, name, parsed, quote });
  }

  // Layer 2 Guardrail: Scrub any accidental payment/UPI leak
  replyText = sanitizeNoPaymentDetails(replyText, isTelugu || parsed.hasTeluguChars);

  return {
    replyText,
    isPaymentRedirect: false,
    provider,
    parsed,
    quote,
  };
}
