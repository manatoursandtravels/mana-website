import { BUSINESS, SERVICES, RATES, USED_CARS_INVENTORY, GOOGLE_REVIEWS_DATA } from './constants.js';

/**
 * Dynamically compiles structured, single-source-of-truth knowledge sections
 * from live website constants & routes. Zero payment/UPI/bank details are included.
 */
export function getWebsiteKnowledgeSections() {
  const sections = [
    {
      id: 'business-identity',
      title: 'Business Identity, Location & Direct Phone Contacts',
      keywords: ['contact', 'phone', 'number', 'address', 'location', 'office', 'kadapa', 'hours', 'open', 'pavan', 'helpdesk', 'call', 'mana'],
      content: [
        `Business Name: ${BUSINESS.name} (${BUSINESS.tagline})`,
        `Google Rating: ${BUSINESS.googleRating} Stars (${GOOGLE_REVIEWS_DATA.reviewCount} verified reviews)`,
        `Address: ${BUSINESS.address}`,
        `Operating Hours: 24/7 Dispatch & Support`,
        `Primary Contact (Pavan — Fleet & Self-Drive Desk): ${BUSINESS.phone.pavanDisplay}`,
        `Booking Helpdesk (24/7 Outstation & Quotes): ${BUSINESS.phone.helpdeskDisplay}`,
        `Website: https://${BUSINESS.website}`,
        `Payment & Advance Policy: We do NOT share payment IDs, bank details, or payment instructions via automated chat. Customers must call ${BUSINESS.phone.pavanDisplay} or ${BUSINESS.phone.helpdeskDisplay} directly for booking advance or payment instructions.`,
      ].join('\n'),
    },
    {
      id: 'self-drive-fleet',
      title: 'Self-Drive Car Rentals in Kadapa (Tariffs, Deposit, Fuel & KYC)',
      keywords: ['self drive', 'self-drive', 'without driver', 'xuv', '3xo', 'ertiga', 'innova', 'crysta', 'etios', 'dzire', 'sedan', 'deposit', 'security', 'two wheeler', 'bike', 'fuel', 'kyc', 'dl', 'licence', 'license', 'aadhaar', 'documents', 'weekly', 'monthly', 'subscription', 'offer', 'discount', '150'],
      content: [
        `Self-Drive Vehicles & 24-Hour Daily Tariffs (Kadapa):`,
        `- Executive Sedan (Swift Dzire / Toyota Etios, 5 Seats): ₹1,499/day`,
        `- Mahindra XUV 3XO Stealth Black Edition (Skyroof SUV, 5 Seats): ₹1,999/day`,
        `- Maruti Ertiga VXi MPV (7 Seats): ₹2,500/day`,
        `- Toyota Innova Crysta (7 Captain Seats): ₹2,999/day`,
        `Multi-Day & Subscription Packages:`,
        ...RATES.selfDrive.map((r) => `- ${r.label}: ${r.price} (${r.period}) — ${r.desc}`),
        `Monthly Subscriptions (3,000–3,500 km/mo):`,
        ...RATES.monthlySubscriptions.map((m) => `- ${m.name} (${m.models}): ${m.monthlyRate}, ${m.kmAllowance}`),
        `Self-Drive Rules & Eligibility:`,
        `- Minimum Age: ${RATES.selfDrivePolicy.minAge}`,
        `- Required Documents: ${RATES.selfDrivePolicy.docsRequired.join(', ')} (2-min online KYC at /self-drive-kyc or at handover)`,
        `- Security Collateral: ₹15,000 refundable security deposit OR park a Two-Wheeler with original RC/documents at our Kadapa hub until vehicle return. Rental charges are collected at handover.`,
        `- Fuel Policy: Customer-managed fuel (0% markup) — pick up and return at the exact same fuel level. Active FASTag installed (tolls paid by customer on actuals).`,
        `- First-Time Customer Welcome Offer: Flat ₹150 OFF on 1st booking; 7-day weekly bookings save ₹800 + complimentary MANA T-shirt.`,
      ].join('\n'),
    },
    {
      id: 'chauffeur-routes',
      title: 'Outstation Cabs, Airport Drops, Pilgrimage & Sightseeing Routes',
      keywords: ['cab', 'taxi', 'outstation', 'tirupati', 'tirumala', 'darshan', 'bangalore', 'kial', 'hyderabad', 'rgia', 'chennai', 'vijayawada', 'srisailam', 'ahobilam', 'kalahasti', 'adoni', 'kurnool', 'proddatur', 'pulivendula', 'rayachoty', 'gandikota', 'belum', 'ooty', 'goa', 'local', '4hr', '8hr', 'airport', 'fare', 'price', 'rate', 'one way', 'round trip'],
      content: [
        `Chauffeur Services Overview:`,
        ...SERVICES.map((s) => `- ${s.label}: ${s.desc}`),
        `Local Kadapa City Packages: 4 Hours / 40 km and 8 Hours / 80 km (AC & fuel included; call ${BUSINESS.phone.pavanDisplay} for today's exact rate).`,
        `Key Outstation & Pilgrimage Corridors from Kadapa:`,
        ...RATES.routes.map((r) => `- ${r.from} to ${r.to} (${r.km}): One-way & discounted round-trip available`),
        `- Adoni ↔ Kadapa (~205 km) & Kurnool ↔ Kadapa (~145 km): Sedan, Ertiga 7-Seater, and Innova Crysta one-way & round-trip rentals`,
        `- Proddatur, Pulivendula, Rayachoty, Badvel, Jammalamadugu & Rajampet 24/7 pickups`,
        `Airport Transfers: Tirupati Airport (TIR), Bangalore Airport (KIAL), Hyderabad Airport (RGIA), Chennai Airport (MAA).`,
        `Sightseeing & Holiday Tours: Gandikota Canyon Day Trip (~240 km), Belum Caves (~200 km), Gandikota + Belum Combo (~280 km), Ooty 3D/2N, Goa 4D/3N.`,
        `Note on Custom Chauffeur Fares: Exact outstation & airport prices depend on pickup point, stops, tolls, and travel dates — customers can call ${BUSINESS.phone.pavanDisplay} or ${BUSINESS.phone.helpdeskDisplay} for an instant firm quote.`,
      ].join('\n'),
    },
    {
      id: 'fleet-partner',
      title: 'Attach Your Car — Fleet Partner Program (Kadapa & Rayalaseema)',
      keywords: ['attach', 'partner', 'owner', 'earn', 'income', 'share', '70%', '65%', 'dco', 'driver cum owner', 'yellow', 'white plate', 'ertiga', 'verna', 'dzire', 'commission', 'settlement', 'monday'],
      content: [
        `MANA Fleet Partner Program (/partner):`,
        `- Earn ₹28,000–₹75,000/month by attaching Sedans, SUVs, 7-Seater Ertigas, Innova Crystas, or Tempo Travellers across Kadapa, Proddatur, Pulivendula, Tirupati (AP03), Kurnool, Adoni, and Rayachoty.`,
        `- Joining Fee: ₹0 registration fee, ₹0 platform subscription.`,
        `- Vehicle Age Tiers:`,
        `  * Tier 1 (2021–2026 models): 70% net revenue share to owner; priority Self-Drive & Outstation dispatches.`,
        `  * Tier 2 (2017–2020 models): 65% net revenue share on flexible on-demand trips.`,
        `  * Tier 3 (2012–2016 models): Eligible for Driver-Cum-Owner (DCO) / On-Demand overflow dispatch.`,
        `- Models: Full-Time Dedicated Hub Attachment, Flexible On-Demand, or Driver-Cum-Owner (DCO).`,
        `- Written legal attachment agreement signed by both parties (/partner-agreement). Weekly Monday or trip-by-trip settlements.`,
        `- Apply online at https://${BUSINESS.website}/partner or call Pavan on ${BUSINESS.phone.pavanDisplay}.`,
      ].join('\n'),
    },
    {
      id: 'used-cars',
      title: 'MANA Certified Pre-Owned Used Cars & Sell Your Car',
      keywords: ['used car', 'buy car', 'second hand', 'pre-owned', 'sell car', 'valuation', 'rto', 'loan', 'emi', 'test drive', 'warranty', 'etios', 'swift', 'grand i10'],
      content: [
        `Certified Used Cars in Kadapa (/used-cars):`,
        `- 150-point diagnostic inspection, genuine odometer guarantee, end-to-end Kadapa RTO RC transfer, and up to 90% bank EMI support.`,
        `Current Highlighted Inventory (${USED_CARS_INVENTORY.length} vehicles):`,
        ...USED_CARS_INVENTORY.map((c) => `- ${c.year} ${c.name} (${c.fuel}, ${c.kmDisplay}, ${c.rto}): ${c.priceDisplay} (${c.emiStarting})`),
        `- Want to sell your car? Free 15-min doorstep valuation in Kadapa via /used-cars#sell-car-section or call ${BUSINESS.phone.pavanDisplay}.`,
      ].join('\n'),
    },
    {
      id: 'corporate-wedding-faq',
      title: 'Corporate Travel, Wedding Fleet, Cancellation & Terms',
      keywords: ['corporate', 'gst', 'invoice', 'company', 'wedding', 'marriage', 'event', 'decorated', 'cancel', 'cancellation', 'refund', 'damage', 'accident', 'breakdown', 'terms', 'privacy'],
      content: [
        `- Corporate Travel: Monthly executive retainers, factory/plant visits, and GST-compliant invoices.`,
        `- Wedding & Events: Decorated VIP Innova Crystas, white sedan fleets, and guest Tempo Travellers.`,
        `- Breakdown & Roadside Support: 24/7 assistance across AP, TS, KA, and TN. Call ${BUSINESS.phone.pavanDisplay} immediately in case of any issue.`,
        `- Cancellation & Terms: Standard rental agreements and transparent policies available at /self-drive-agreement, /cancellation, and /terms. Disputes subject to Kadapa jurisdiction.`,
      ].join('\n'),
    },
  ];

  return sections;
}

/**
 * Returns full formatted context string for LLMs (compact, factual, no payment details).
 */
export function buildFullWebsiteKnowledgeContext() {
  return getWebsiteKnowledgeSections()
    .map((s) => `### ${s.title}\n${s.content}`)
    .join('\n\n');
}

/**
 * Keyword/relevance retrieval over website knowledge sections for deterministic
 * fallback or focused LLM context injection.
 */
export function searchWebsiteKnowledgeBase(query = '', limit = 3) {
  const q = (query || '').toLowerCase().trim();
  const sections = getWebsiteKnowledgeSections();
  if (!q) return sections.slice(0, limit);

  const tokens = q
    .replace(/[^\p{L}\p{N}\s-]/gu, ' ')
    .split(/\s+/)
    .filter((t) => t.length >= 2);

  const scored = sections.map((sec) => {
    let score = 0;
    const hay = `${sec.title} ${sec.content}`.toLowerCase();
    for (const kw of sec.keywords) {
      if (q.includes(kw)) score += 5;
    }
    for (const tok of tokens) {
      if (hay.includes(tok)) score += 2;
    }
    return { sec, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const top = scored.filter((item) => item.score > 0).slice(0, limit).map((item) => item.sec);
  return top.length > 0 ? top : [sections[0], sections[1], sections[2]];
}
