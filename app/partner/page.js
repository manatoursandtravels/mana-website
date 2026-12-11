'use client';
import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import { BUSINESS } from '@/lib/constants';
import { trackFormSubmission } from '@/lib/analytics';
import {
  FleetPartnerIllustration,
  EarningsGrowthIllustration,
  ContractLegalIllustration,
  SafetyInfographic,
  PricingInfographic,
  WhatsAppInfographic,
  LocalExpertiseInfographic,
} from '@/components/Illustrations';
import styles from './partner.module.css';

const partnerModels = [
  {
    badge: '🏆 Highest Earning Potential',
    title: 'Full-Time Dedicated Fleet Partner',
    modelValue: 'Full-Time Dedicated',
    driverValue: 'Provide Car to MANA (Self-Drive / Cab)',
    desc: 'Attach your vehicle exclusively to the MANA network and let it work around the clock. Receive guaranteed monthly booking volumes, first-priority outstation assignments, a 70% revenue share, and predictable weekly settlements — while you do nothing.',
    earnings: '₹35,000 – ₹55,000 / mo',
    features: ['Guaranteed monthly trip quotas — no empty days', 'First-priority on corporate & outstation routes', '70% net revenue directly to vehicle owner', 'Scheduled weekly UPI / bank settlements'],
  },
  {
    badge: '✅ Total Flexibility',
    title: 'Flexible On-Demand Partner',
    modelValue: 'Flexible On-Demand',
    driverValue: 'Own Driver / Driver-Cum-Owner',
    desc: 'Your car stays on your schedule. Accept outstation or weekend trips at your convenience with a full 70/30 revenue split in your favour. Zero forced shifts, zero minimum commitments — pure passive income on your terms.',
    earnings: '₹18,000 – ₹32,000 / mo',
    features: ['Zero forced shifts or minimums — ever', '70% revenue to vehicle owner, every trip', 'You choose your preferred routes', 'Instant trip-by-trip UPI settlement'],
  },
  {
    badge: '💰 Maximum Revenue',
    title: 'Driver-Cum-Owner (DCO) Partner',
    modelValue: 'Driver-Cum-Owner (DCO)',
    driverValue: 'Own Driver / Driver-Cum-Owner',
    desc: 'Drive your own car on verified MANA VIP, airport, and sacred temple tours. Earn premium pilgrimage-route fares, 70% revenue share, and 100% of all passenger tips and direct driver allowances — nothing held back.',
    earnings: '₹40,000 – ₹65,000+ / mo',
    features: ['Direct owner-driver partnership — full control', '70% trip share + 100% of tips & allowances', 'Premium clientele — verified, respectful travellers', 'Immediate cash or UPI payments after every trip'],
  },
];

const earningsData = [
  {
    type: 'Executive Sedans',
    models: 'Toyota Etios, Maruti Dzire, Hyundai Verna',
    monthlyTrips: '16 – 22 Trips',
    routes: 'Kadapa local, Tirupati drops, Gandikota tours',
    gross: '₹28,000 – ₹42,000 / mo',
  },
  {
    type: '7-Seater MPVs',
    models: 'Maruti Ertiga, Kia Carens, Mahindra Marazzo',
    monthlyTrips: '12 – 18 Trips',
    routes: 'Bangalore airport, Hyderabad outstation, Srisailam',
    gross: '₹36,000 – ₹52,000 / mo',
  },
  {
    type: 'Luxury Premium MPVs',
    models: 'Toyota Innova Crysta, Toyota Hycross',
    monthlyTrips: '8 – 14 Trips',
    routes: 'Executive corporate charters, VIP temple visits',
    gross: '₹48,000 – ₹68,000 / mo',
  },
  {
    type: 'Tempo Travellers',
    models: 'Force Urbania, Force Traveller (12–26 Seats)',
    monthlyTrips: '5 – 10 Tours',
    routes: 'Multi-day pilgrimage & family wedding fleets',
    gross: '₹55,000 – ₹85,000 / mo',
  },
];

const CALC_VEHICLES = [
  { label: '5 Seater Sedan (Dzire / Etios / Verna)', seatValue: '5 Seater Sedan', dailyGross: 2300 },
  { label: 'Compact SUV (XUV 3XO / Nexon / Brezza)', seatValue: 'Compact SUV', dailyGross: 2700 },
  { label: '7 Seater MPV (Maruti Ertiga / Carens)', seatValue: '7 Seater MPV', dailyGross: 3200 },
  { label: 'Luxury MPV (Toyota Innova Crysta)', seatValue: 'Luxury MPV', dailyGross: 4200 },
  { label: 'Tempo Traveller (12–26 Seats)', seatValue: 'Tempo Traveller', dailyGross: 6200 },
];

const partnerGuarantees = [
  {
    Illustration: EarningsGrowthIllustration,
    title: '70% Revenue Share — Paid On Time, Every Time',
    desc: 'A guaranteed 70% share to vehicle owners with trip-by-trip digital UPI transfers or weekly bank settlements. Every single trip. No deductions, no delays, no exceptions.',
  },
  {
    Illustration: ContractLegalIllustration,
    title: 'Formal Written Contract — Your Protection in Writing',
    desc: 'Every partnership is protected by a clear written legal agreement signed by both parties, safeguarding your vehicle asset, rate structure, and owner rights.',
  },
  {
    Illustration: PricingInfographic,
    title: '₹0 Joining Fees. ₹0 Hidden Charges. ₹0 Platform Subscriptions.',
    desc: 'Start earning from your very first trip. No registration fee, no security deposit, no platform subscription. If your car earns, you earn — that simple.',
  },
  {
    Illustration: SafetyInfographic,
    title: 'Pre-Screened, Verified Customer Base',
    desc: 'Every passenger booking is identity-verified, contact-checked, and assessed for respectful travel conduct before your vehicle is dispatched. Your asset is protected.',
  },
  {
    Illustration: LocalExpertiseInfographic,
    title: '100% Toll, Fuel & Permit Transparency',
    desc: 'All customer tolls, parking charges, and state entry permits are collected from passengers at actuals. Your core vehicle earnings are never diluted by operational overheads.',
  },
  {
    Illustration: WhatsAppInfographic,
    title: '24/7 Direct WhatsApp Fleet Command',
    desc: 'A dedicated MANA coordinator is reachable around the clock for route guidance, real-time dispatch updates, and priority emergency breakdown support.',
  },
];

const onboardingSteps = [
  {
    step: '1',
    title: 'Submit in 2 Minutes',
    desc: 'Fill out our streamlined vehicle registration form below with your car model, year, and base city. Takes under 2 minutes.',
  },
  {
    step: '2',
    title: '24-Hour Document Review',
    desc: 'Our fleet team verifies your RC, insurance, permit status, and Driver KYC within 24 hours — you’ll receive a WhatsApp confirmation.',
  },
  {
    step: '3',
    title: 'Quick Inspection & Contract Sign',
    desc: 'Bring your vehicle for a 20-minute physical check at Kadapa Hub or submit live inspection video. Sign the formal written agreement.',
  },
  {
    step: '4',
    title: 'Your First Trip, This Weekend',
    desc: 'Your vehicle is activated on our live dispatch system. Start receiving passenger trips immediately — your first payout arrives Monday or per trip.',
  },
];

const partnerFaqs = [
  {
    q: 'Exactly how does the 70% revenue share work in practice?',
    a: 'For every trip completed on Tier 1 vehicles (2021+), 70% of the total net customer fare goes directly to you as the vehicle owner. MANA retains 30% to fund marketing, customer acquisition, 24/7 dispatch operations, and technology. Tolls and parking are always charged to the passenger at actuals — your share is never diluted by operational costs.',
  },
  {
    q: 'How and when do I get paid? Can I get paid after every trip?',
    a: 'You choose how you receive your earnings: (1) Immediate digital UPI settlement right after each trip completes, or (2) Consolidated weekly bank transfer every Monday. Every trip invoice and breakdown is shared with you on WhatsApp in real time so you always know exactly what you earned.',
  },
  {
    q: 'Is there any registration fee, platform fee, or security deposit to join?',
    a: 'Absolutely not. Attaching your vehicle to MANA Tours & Travels is 100% free — zero registration fees, zero platform subscriptions, and zero security deposits. We earn only when your car earns.',
  },
  {
    q: 'Can I attach a 2012–2020 car or a vehicle from Tirupati, Kurnool, or Proddatur?',
    a: 'Yes! Vehicles across Kadapa, Proddatur, Pulivendula, Tirupati (AP03), Kurnool, Adoni, and Nandyal are welcome. 2017–2020 models join Tier 2 (65% share), and clean 2012–2016 vehicles are onboarded on Tier 3 On-Demand / Driver-Cum-Owner (DCO) overflow dispatch.',
  },
  {
    q: 'Can I attach my private (white plate) car to MANA?',
    a: 'We prioritize commercially registered (yellow T-board) vehicles for full fleet integration. If you own a well-maintained private car, we can guide you through commercial permit conversion or owner-operated options.',
  },
  {
    q: 'Do I have to provide a driver, or can I drive my own vehicle?',
    a: 'Both are fully welcome. Drive your own vehicle as a Driver-Cum-Owner (DCO) and keep your trip share plus 100% of tips. Or attach your car to our Kadapa hub / provide your verified driver — the choice is entirely yours.',
  },
];

const BASE_CITIES = [
  'Kadapa City',
  'Proddatur',
  'Pulivendula',
  'Rayachoty',
  'Tirupati / Chittoor (AP03)',
  'Kurnool / Adoni',
  'Nandyal / Allagadda',
  'Rajampet / Badvel',
  'Other AP / Telangana',
];

function computePartnerTier(yearNum) {
  if (yearNum >= 2021) {
    return {
      code: 'TIER 1',
      sharePct: 0.7,
      shareLabel: '70% Share',
      badge: '👑 Tier 1 Qualified — 70% Revenue Share',
      desc: 'Late-model vehicles (2021–2026) qualify for our top 70/30 revenue share, weekly Monday payouts, and priority Self-Drive & Outstation dispatches.',
      color: '#34D399',
      bg: 'rgba(16, 185, 129, 0.12)',
      border: 'rgba(16, 185, 129, 0.35)',
    };
  }
  if (yearNum >= 2017) {
    return {
      code: 'TIER 2',
      sharePct: 0.65,
      shareLabel: '65% Share',
      badge: '⚡ Tier 2 Qualified — 65% Flexible On-Demand',
      desc: 'Well-maintained 2017–2020 cars qualify for 65% net revenue share on active trips after a 15-min mechanical & AC check at our Kadapa hub.',
      color: '#38BDF8',
      bg: 'rgba(56, 189, 248, 0.12)',
      border: 'rgba(56, 189, 248, 0.35)',
    };
  }
  return {
    code: 'TIER 3',
    sharePct: 0.65,
    shareLabel: 'DCO / Overflow Share',
    badge: '🛡️ Tier 3 Economy / DCO Overflow Dispatch Eligible',
    desc: 'Vehicles aged 10+ years (2012–2016) are onboarded on On-Demand / Driver-Cum-Owner commission basis (owner handles mechanical wear & RC/FC compliance).',
    color: '#FBBF24',
    bg: 'rgba(245, 158, 11, 0.12)',
    border: 'rgba(245, 158, 11, 0.35)',
  };
}

export default function PartnerPage() {
  const [lang, setLang] = useState('en');
  const [calcVehicleIdx, setCalcVehicleIdx] = useState(2); // Default: 7 Seater Ertiga
  const [calcYear, setCalcYear] = useState('2023');
  const [calcDays, setCalcDays] = useState(22);

  const [form, setForm] = useState({
    ownerName: '',
    phone: '',
    vehicleModel: '',
    year: '2023',
    city: 'Kadapa City',
    regNumber: '',
    boardType: 'Yellow Commercial (T-Board)',
    driverMode: 'Own Driver / Driver-Cum-Owner',
    fuelType: 'Diesel',
    seats: '7 Seater MPV',
    modelPreference: 'Full-Time Dedicated',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const calcTier = useMemo(() => computePartnerTier(parseInt(calcYear, 10) || 2023), [calcYear]);
  const calcVehicle = CALC_VEHICLES[calcVehicleIdx] || CALC_VEHICLES[0];
  const calcMonthlyNet = Math.round(calcVehicle.dailyGross * calcDays * calcTier.sharePct);
  const calcWeeklyNet = Math.round(calcMonthlyNet / 4);

  const yearNum = parseInt(form.year, 10) || 2023;
  const partnerTier = computePartnerTier(yearNum);

  const estimatedLabel = useMemo(() => {
    const matched = CALC_VEHICLES.find((v) => v.seatValue === form.seats) || CALC_VEHICLES[0];
    const low = Math.round(matched.dailyGross * 16 * partnerTier.sharePct);
    const high = Math.round(matched.dailyGross * 24 * partnerTier.sharePct);
    return `₹${low.toLocaleString('en-IN')}–₹${high.toLocaleString('en-IN')}/mo (${partnerTier.shareLabel} · ${partnerTier.code})`;
  }, [form.seats, partnerTier]);

  const prefilledAgreementUrl = `/partner-agreement?template=standard&owner=${encodeURIComponent(
    form.ownerName || 'Partner Owner'
  )}&phone=${encodeURIComponent(form.phone || '')}&car=${encodeURIComponent(
    form.vehicleModel.trim() || 'Attached Vehicle'
  )}&year=${encodeURIComponent(form.year)}&reg=${encodeURIComponent(
    form.regNumber || ''
  )}&seats=${encodeURIComponent(form.seats)}&tier=${encodeURIComponent(partnerTier.code)}`;

  const waUrl = useMemo(() => {
    const lines = [
      `*New Vehicle Attachment Application (${partnerTier.code}) — MANA Fleet Partner*`,
      '',
      `*Owner Name:* ${form.ownerName}`,
      `*Phone Number:* ${form.phone}`,
      `*Base City / Hub:* ${form.city}`,
      `*Vehicle:* ${form.vehicleModel} (${form.year} Model)`,
      `*Registration No:* ${form.regNumber || 'Will share photo'}`,
      `*Number Plate:* ${form.boardType}`,
      `*Driver Arrangement:* ${form.driverMode}`,
      `*Fuel & Category:* ${form.fuelType} · ${form.seats}`,
      `*Eligible Tier:* ${partnerTier.badge}`,
      `*Preferred Plan:* ${form.modelPreference}`,
      `*Est. Monthly Net:* ${estimatedLabel}`,
      form.notes ? `*Additional Notes:* ${form.notes}` : null,
      '',
      'Sharing RC & Insurance photos right after this message for quick 24-hour onboarding!',
    ].filter(Boolean).join('\n');

    return `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(lines)}`;
  }, [form, partnerTier, estimatedLabel]);

  const scrollToFormWithPreset = (updates) => {
    setForm((prev) => ({ ...prev, ...updates }));
    const el = document.getElementById('attach-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.ownerName || !form.phone || !form.vehicleModel || submitting) return;

    setSubmitting(true);
    trackFormSubmission('Fleet Partner Application', `${form.vehicleModel} (${form.year})`);

    try {
      await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.ownerName,
          phone: form.phone,
          service: `Fleet Partner Attachment (${partnerTier.shareLabel})`,
          tripType: `${form.modelPreference} | ${form.driverMode}`,
          vehicleChoice: `${form.vehicleModel} (${form.year})`,
          pickup: `${form.vehicleModel} (${form.year}) — ${form.city}`,
          destination: `Reg: ${form.regNumber || 'Pending'} (${form.boardType})`,
          passengers: form.seats,
          estimatedPrice: estimatedLabel,
          notes: `Fuel: ${form.fuelType} | City: ${form.city} | Board: ${form.boardType} | Mode: ${form.driverMode}${form.notes ? ` | Notes: ${form.notes}` : ''}`,
          sourceUrl: '/partner',
        }),
      });
    } catch {}

    setSubmitting(false);
    setSubmitted(true);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <Header />

      {/* ══ 1. HERO SECTION ══ */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image
            src="/images/partner-hero.jpg"
            alt="MANA Tours & Travels vehicle owner partnership in front of Innova Crysta and Etios fleet"
            fill
            priority
            quality={95}
            style={{ objectFit: 'cover', objectPosition: 'center 40%' }}
          />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroPill}>
            <span>🤝 Accepting Cars Across Kadapa, Tirupati, Kurnool &amp; Rayalaseema — Up to 70% Share</span>
          </div>

          <h1 className={styles.heroTitle}>
            Your Car Is an Asset.<br />
            <span className={styles.heroTitleGradient}>Make It Earn ₹30,000–₹75,000 / Month.</span>
          </h1>

          <p className={styles.heroSubtitle}>
            Turn your parked or underutilised car into steady monthly income with Kadapa&apos;s 5.0★ travel network. <strong>Up to 70% partner revenue share</strong>, high-demand outstation &amp; self-drive bookings, zero joining fees, and 2012–2026 models accepted.
          </p>

          <div className={styles.heroCtas}>
            <a href="#attach-form" className="btn btn--primary btn--xl">
              🚗 Attach Your Vehicle — Apply Now
            </a>
            <a href="#earnings-calc" className="btn btn--secondary btn--xl">
              🧮 Calculate Your Monthly Income
            </a>
            <a
              href={`tel:${BUSINESS.phone.pavan}`}
              className="btn btn--brass btn--xl"
            >
              📞 Call Pavan: {BUSINESS.phone.pavanDisplay}
            </a>
          </div>

          <div className={styles.partnerStats}>
            <div>
              <div className={styles.pStatNum}>70%</div>
              <div className={styles.pStatLabel}>Direct Revenue to Car Owner</div>
            </div>
            <div>
              <div className={styles.pStatNum}>₹0</div>
              <div className={styles.pStatLabel}>Joining / Setup Deposit</div>
            </div>
            <div>
              <div className={styles.pStatNum}>24h</div>
              <div className={styles.pStatLabel}>Fast Vehicle Onboarding</div>
            </div>
            <div>
              <div className={styles.pStatNum}>100%</div>
              <div className={styles.pStatLabel}>Weekly Monday UPI Payouts</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ 2. 3 PARTNERSHIP MODELS ══ */}
      <section className="section" style={{ background: 'var(--obsidian-surface)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Three Paths to Passive Income</span>
            <h2>Choose the Partnership Model That Fits Your Life</h2>
            <div className="divider" />
            <p>Whether you want guaranteed monthly income, full scheduling freedom, or maximum earnings as an owner-driver — MANA has a model built exactly for you.</p>
          </div>

          <div className={styles.modelsGrid}>
            {partnerModels.map((m, i) => (
              <div key={i} className={styles.modelCard}>
                <span className={styles.modelBadge}>{m.badge}</span>
                <h3 className={styles.modelTitle}>{m.title}</h3>
                <p className={styles.modelDesc}>{m.desc}</p>
                <div className={styles.modelEarnings}>
                  <div className={styles.modelEarnLabel}>Estimated Monthly Net</div>
                  <div className={styles.modelEarnVal}>{m.earnings}</div>
                </div>
                <ul className="checklist">
                  {m.features.map((f, fIndex) => (
                    <li key={fIndex}>{f}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() =>
                    scrollToFormWithPreset({
                      modelPreference: m.modelValue,
                      driverMode: m.driverValue,
                    })
                  }
                  className="btn btn--charcoal"
                  style={{ marginTop: 'auto', width: '100%', justifyContent: 'center' }}
                >
                  Select &amp; Apply for {m.modelValue} →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ 3. INTERACTIVE EARNINGS CALCULATOR & VEHICLE MATRIX ══ */}
      <section className="section" style={{ background: 'var(--pearl-bg)' }} id="earnings-calc">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Real Numbers, Real Routes</span>
            <h2>Calculate What Your Car Can Earn With MANA</h2>
            <div className="divider" />
            <p>Select your car type, manufacturing year, and active days below to preview your estimated monthly take-home payout.</p>
          </div>

          <div className={styles.calcBox}>
            <div className={styles.calcGrid}>
              <div className={styles.calcControls}>
                <div className={`form-group ${styles.calcControlFull}`}>
                  <label className="form-label">Select Your Vehicle Type</label>
                  <select
                    className="form-input"
                    value={calcVehicleIdx}
                    onChange={(e) => setCalcVehicleIdx(Number(e.target.value))}
                  >
                    {CALC_VEHICLES.map((v, idx) => (
                      <option key={v.seatValue} value={idx}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Manufacturing Year Tier</label>
                  <select
                    className="form-input"
                    value={calcYear}
                    onChange={(e) => setCalcYear(e.target.value)}
                  >
                    <option value="2024">2021–2026 Model (Tier 1 · 70% Share)</option>
                    <option value="2019">2017–2020 Model (Tier 2 · 65% Share)</option>
                    <option value="2014">2012–2016 Model (Tier 3 · DCO Overflow)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Active Days / Month</label>
                  <div className={styles.daysRow}>
                    {[12, 18, 22, 26].map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setCalcDays(d)}
                        className={`${styles.dayBtn} ${calcDays === d ? styles.dayBtnActive : ''}`}
                      >
                        {d} Days
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.calcResult}>
                <span className={styles.calcResultLabel}>
                  Estimated Monthly Take-Home ({calcTier.code})
                </span>
                <div className={styles.calcResultAmount}>
                  ₹{calcMonthlyNet.toLocaleString('en-IN')}/mo
                </div>
                <div className={styles.calcResultMeta}>
                  Approx. <strong>₹{calcWeeklyNet.toLocaleString('en-IN')}/week</strong> via Monday UPI ·{' '}
                  <strong>{Math.round(calcTier.sharePct * 100)}%</strong> owner share ({calcDays} active days). Tolls &amp; parking paid extra by passengers.
                </div>
                <button
                  type="button"
                  onClick={() =>
                    scrollToFormWithPreset({
                      seats: calcVehicle.seatValue,
                      year: calcYear,
                      modelPreference:
                        calcYear === '2014'
                          ? 'Driver-Cum-Owner (DCO)'
                          : calcDays >= 22
                          ? 'Full-Time Dedicated'
                          : 'Flexible On-Demand',
                    })
                  }
                  className="btn btn--primary"
                  style={{ width: '100%', justifyContent: 'center', marginTop: '4px' }}
                >
                  Lock This Plan &amp; Apply ↓
                </button>
              </div>
            </div>
          </div>

          <div className={styles.earningsTableWrap}>
            <table className={styles.earningsTable}>
              <thead>
                <tr>
                  <th>Vehicle Category</th>
                  <th>Popular Vehicle Models</th>
                  <th>Expected Monthly Trips</th>
                  <th>Typical Routes Operated</th>
                  <th>Estimated Partner Net (70% Share)</th>
                </tr>
              </thead>
              <tbody>
                {earningsData.map((row, i) => (
                  <tr key={i}>
                    <td className={styles.vehicleNameCell}>{row.type}</td>
                    <td>{row.models}</td>
                    <td>{row.monthlyTrips}</td>
                    <td>{row.routes}</td>
                    <td className={styles.earningHighlight}>{row.gross}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ══ 4. 6 FOUNDATIONAL PARTNER GUARANTEES ══ */}
      <section className="section" style={{ background: 'var(--obsidian-surface)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">The MANA Trust Standard</span>
            <h2>The 6 Promises We Put in Writing</h2>
            <div className="divider" />
            <p>Six core business commitments built to protect your vehicle asset, guarantee your income, and give you complete peace of mind.</p>
          </div>

          <div className={styles.guaranteesGrid}>
            {partnerGuarantees.map((g, i) => {
              const Graphic = g.Illustration;
              return (
                <div key={i} className={styles.guaranteeCard}>
                  <div className={styles.guaranteeIcon}>
                    <Graphic size={50} />
                  </div>
                  <h3 className={styles.guaranteeTitle}>{g.title}</h3>
                  <p className={styles.guaranteeDesc}>{g.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══ 5. 4-STEP ONBOARDING PROCESS ══ */}
      <section className="section" style={{ background: 'var(--pearl-bg)' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Fast &amp; Frictionless</span>
            <h2>From Parked to Profitable in 24 Hours</h2>
            <div className="divider" />
            <p>Zero red tape, zero complicated onboarding. Get your vehicle verified, contracted, and earning on the road within one business day.</p>
          </div>

          <div className={styles.stepsGrid}>
            {onboardingSteps.map((s, i) => (
              <div key={i} className={styles.stepCard}>
                <div className={styles.stepNum}>{s.step}</div>
                <h3 className={styles.stepTitle}>{s.title}</h3>
                <p className={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: '28px',
              background: 'var(--obsidian-surface)',
              border: '1px solid var(--brass-border)',
              borderRadius: 'var(--r-xl)',
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '16px',
            }}
          >
            <div>
              <div style={{ color: 'var(--brass-light)', fontWeight: 800, fontSize: '1.05rem', marginBottom: '4px' }}>
                📄 Standard Commercial Vehicle Attachment Agreement
              </div>
              <div style={{ color: 'var(--charcoal-400)', fontSize: '0.88rem' }}>
                Total legal clarity under Motor Vehicles Act, 1988: 70/30 revenue share terms, zero personal damage liability, and 24/7 telematics access.
              </div>
            </div>
            <Link
              href="/partner-agreement"
              className="btn btn--primary"
              style={{ padding: '10px 20px', fontSize: '0.88rem', textDecoration: 'none' }}
            >
              Inspect Agreement Format ↗
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 6. APPLICATION FORM & ELIGIBILITY CHECKLIST ══ */}
      <section className="section" style={{ background: 'var(--obsidian-surface)' }} id="attach-form">
        <div className="container">
          <div className={styles.regLayout}>
            <div className={styles.formCard}>
              <div className={styles.formHeader}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '10px' }}>
                  <span className="eyebrow" style={{ display: 'inline-flex', marginBottom: 0 }}>
                    Vehicle Attachment Application
                  </span>
                  <div className={styles.langToggle} role="group" aria-label="Language switch">
                    <button
                      type="button"
                      onClick={() => setLang('en')}
                      className={`${styles.langBtn} ${lang === 'en' ? styles.langBtnActive : ''}`}
                    >
                      English
                    </button>
                    <button
                      type="button"
                      onClick={() => setLang('te')}
                      className={`${styles.langBtn} ${lang === 'te' ? styles.langBtnActive : ''}`}
                    >
                      తెలుగు
                    </button>
                  </div>
                </div>

                {lang === 'te' ? (
                  <>
                    <h2 className={styles.formTitle}>మీ కారును MANA ట్రావెల్స్‌కు అటాచ్ చేయండి</h2>
                    <p className={styles.formSubtitle}>
                      కడప, ప్రొద్దుటూరు, తిరుపతి, కర్నూలు, ఆదోని మరియు రాయలసీమలో మీ సెడాన్, ఎర్టిగా లేదా ఇన్నోవాను అటాచ్ చేసి నెలకు ₹30,000–₹75,000+ సంపాదించండి. జాయినింగ్ ఫీజు ₹0 · ప్రతి సోమవారం UPI పేమెంట్.
                    </p>
                  </>
                ) : (
                  <>
                    <h2 className={styles.formTitle}>Your First Trip Could Be This Weekend</h2>
                    <p className={styles.formSubtitle}>
                      Fill in your vehicle details below. Our Kadapa fleet team reviews every application personally and calls or WhatsApps you within 2 hours to confirm onboarding.
                    </p>
                  </>
                )}
              </div>

              {submitted && (
                <div
                  style={{
                    padding: '18px 20px',
                    background: 'rgba(16, 185, 129, 0.12)',
                    border: '1.5px solid rgba(52, 211, 153, 0.45)',
                    borderRadius: 'var(--r-xl)',
                    marginBottom: '20px',
                    color: '#E2E8F0',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '12px',
                  }}
                >
                  <div style={{ color: '#34D399', fontWeight: 800, fontSize: '1rem' }}>
                    ✓ Vehicle Application Logged &amp; Sent to Pavan!
                  </div>
                  <div style={{ fontSize: '0.88rem', lineHeight: 1.5 }}>
                    Tap WhatsApp below to share your <strong>RC + Insurance photos</strong> for instant 24-hour approval, or inspect your pre-filled A4 agreement:
                  </div>
                  <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--sm"
                      style={{ background: '#25D366', color: '#FFFFFF', textDecoration: 'none' }}
                    >
                      💬 Send RC Photos on WhatsApp →
                    </a>
                    <Link
                      href={prefilledAgreementUrl}
                      target="_blank"
                      className="btn btn--primary btn--sm"
                      style={{ textDecoration: 'none' }}
                    >
                      📄 Open Pre-Filled A4 Agreement ↗
                    </Link>
                    <a
                      href={`tel:${BUSINESS.phone.pavan}`}
                      className="btn btn--brass btn--sm"
                      style={{ textDecoration: 'none' }}
                    >
                      📞 Call Pavan Now
                    </a>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className={styles.formGrid}>
                <div className={styles.formRow}>
                  <div className="form-group">
                    <label className="form-label">Owner / Driver Name *</label>
                    <input
                      className="form-input"
                      type="text"
                      required
                      placeholder="e.g. Nithish / K. Venkat Reddy"
                      value={form.ownerName}
                      onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Contact Phone / WhatsApp *</label>
                    <input
                      className="form-input"
                      type="tel"
                      required
                      placeholder="+91 98857 XXXXX"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className="form-group">
                    <label className="form-label">Vehicle Make &amp; Model *</label>
                    <input
                      className="form-input"
                      type="text"
                      required
                      placeholder="e.g. Maruti Ertiga VXi / Verna / Crysta"
                      value={form.vehicleModel}
                      onChange={(e) => setForm({ ...form, vehicleModel: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Manufacturing Year *</label>
                    <select
                      className="form-input"
                      value={form.year}
                      onChange={(e) => setForm({ ...form, year: e.target.value })}
                    >
                      {['2026', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018', '2017', '2016', '2015', '2014', '2013', '2012'].map((y) => (
                        <option key={y} value={y}>
                          {y} Model
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className="form-group">
                    <label className="form-label">Base City / District *</label>
                    <select
                      className="form-input"
                      value={form.city}
                      onChange={(e) => setForm({ ...form, city: e.target.value })}
                    >
                      {BASE_CITIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Preferred Partnership Plan</label>
                    <select
                      className="form-input"
                      value={form.modelPreference}
                      onChange={(e) => setForm({ ...form, modelPreference: e.target.value })}
                    >
                      <option value="Full-Time Dedicated">Full-Time Dedicated (Max Monthly Trips)</option>
                      <option value="Flexible On-Demand">Flexible On-Demand (Weekend / Outstation)</option>
                      <option value="Driver-Cum-Owner (DCO)">Driver-Cum-Owner (DCO · Drive Own Car)</option>
                    </select>
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className="form-group">
                    <label className="form-label">Registration Number</label>
                    <input
                      className="form-input"
                      type="text"
                      placeholder="e.g. AP 04 XX 1234 / AP 03 BE 4051"
                      value={form.regNumber}
                      onChange={(e) => setForm({ ...form, regNumber: e.target.value.toUpperCase() })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Number Plate Type</label>
                    <select
                      className="form-input"
                      value={form.boardType}
                      onChange={(e) => setForm({ ...form, boardType: e.target.value })}
                    >
                      <option value="Yellow Commercial (T-Board)">Yellow Commercial (T-Board)</option>
                      <option value="Private White Board">Private White Plate</option>
                    </select>
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className="form-group">
                    <label className="form-label">Fuel &amp; Seating Category</label>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '8px' }}>
                      <select
                        className="form-input"
                        value={form.fuelType}
                        onChange={(e) => setForm({ ...form, fuelType: e.target.value })}
                      >
                        <option value="Diesel">Diesel</option>
                        <option value="Petrol">Petrol</option>
                        <option value="CNG / Hybrid">CNG / Hybrid</option>
                        <option value="EV">Electric</option>
                      </select>
                      <select
                        className="form-input"
                        value={form.seats}
                        onChange={(e) => setForm({ ...form, seats: e.target.value })}
                      >
                        <option value="5 Seater Sedan">5 Seater Sedan</option>
                        <option value="Compact SUV">Compact SUV (XUV 3XO)</option>
                        <option value="7 Seater MPV">7 Seater MPV (Ertiga)</option>
                        <option value="Luxury MPV">Luxury (Innova Crysta)</option>
                        <option value="Tempo Traveller">Tempo Traveller</option>
                        <option value="Hatchback">Hatchback</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Driver &amp; Custody Mode</label>
                    <select
                      className="form-input"
                      value={form.driverMode}
                      onChange={(e) => setForm({ ...form, driverMode: e.target.value })}
                    >
                      <option value="Own Driver / Driver-Cum-Owner">Own Driver / Driver-Cum-Owner (DCO)</option>
                      <option value="Provide Car to MANA (Self-Drive / Cab)">Attach Car to MANA Hub (No Driver Needed)</option>
                    </select>
                  </div>
                </div>

                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: '12px',
                    background: partnerTier.bg,
                    border: `1px solid ${partnerTier.border}`,
                    marginBottom: '4px',
                  }}
                >
                  <div style={{ color: partnerTier.color, fontWeight: 800, fontSize: '0.88rem', marginBottom: '3px' }}>
                    {partnerTier.badge} · Est. {estimatedLabel}
                  </div>
                  <div style={{ color: '#cbd5e1', fontSize: '0.8rem', lineHeight: 1.5 }}>
                    {partnerTier.desc}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Additional Information / Driver Availability</label>
                  <textarea
                    className="form-input"
                    rows="3"
                    placeholder="e.g. Own driver ready anytime, based near Tirupati / Kadapa, available for immediate outstation trips..."
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn--primary btn--xl"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  {submitting ? 'Submitting Application...' : '🚗 Submit My Vehicle — Start Earning'}
                </button>
              </form>
            </div>

            {/* Right Eligibility Checklist & Direct Call Box */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className={styles.eligibilityCard}>
                <h3>📋 Partner &amp; Vehicle Eligibility</h3>
                <ul className="checklist">
                  <li>Valid RC (Registration Certificate) and Fitness Certificate</li>
                  <li>Valid Comprehensive Vehicle Insurance</li>
                  <li>AC in perfect working order (Front &amp; Rear)</li>
                  <li>Model Year 2012–2026 welcome (2021+ Tier 1 70% share; 2012–2020 Tier 2/3 &amp; DCO)</li>
                  <li>Valid Indian Driving License (Commercial badge for Yellow T-Board cabs)</li>
                  <li>Clean, sanitized interior &amp; sound mechanical condition</li>
                </ul>
              </div>

              <div
                style={{
                  background: 'rgba(16, 22, 34, 0.85)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1.5px solid var(--brass-border)',
                  borderRadius: 'var(--r-2xl)',
                  padding: '28px',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                  <FleetPartnerIllustration size={48} />
                  <div>
                    <h4 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--charcoal-900)' }}>
                      Prefer a Direct Conversation?
                    </h4>
                    <p style={{ fontSize: '0.88rem', color: 'var(--charcoal-600)' }}>
                      Call Pavan directly to discuss your vehicle, your preferred routes, and your expected earnings in a quick 5-minute call.
                    </p>
                  </div>
                </div>
                <a
                  href={`tel:${BUSINESS.phone.pavan}`}
                  className="btn btn--primary"
                  style={{ width: '100%', justifyContent: 'center' }}
                >
                  📞 Call Pavan: {BUSINESS.phone.pavanDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* ══ 7. PARTNER FAQ ══ */}
          <div style={{ marginTop: '64px' }}>
            <div className="section-header">
              <span className="eyebrow">Frequently Asked Questions</span>
              <h2>Fleet Partner Questions, Answered Honestly</h2>
              <div className="divider" />
              <p>Clear, direct answers to the questions every new partner asks us before signing.</p>
            </div>

            <div className={styles.faqGrid}>
              {partnerFaqs.map((faq, i) => (
                <details
                  key={i}
                  style={{
                    background: 'var(--pearl-bg)',
                    border: '1px solid var(--pearl-border)',
                    borderRadius: 'var(--r-xl)',
                    padding: '20px 24px',
                  }}
                >
                  <summary
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontWeight: 800,
                      fontSize: '1.05rem',
                      color: 'var(--charcoal-900)',
                      cursor: 'pointer',
                      listStyle: 'none',
                    }}
                  >
                    {faq.q}
                  </summary>
                  <p style={{ marginTop: '12px', color: 'var(--charcoal-600)', fontSize: '0.94rem', lineHeight: 1.75 }}>
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
